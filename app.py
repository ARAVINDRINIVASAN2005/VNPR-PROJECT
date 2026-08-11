from flask import (
    Flask,
    render_template,
    request,
    jsonify,
    redirect,
    Response
)

import os
import csv
from datetime import datetime, timedelta
from werkzeug.utils import secure_filename
from sqlalchemy import func
import io

from config import Config
from models.db import init_db, db
from models.vehicle_model import VehicleRecord
from models.detector import NumberPlateDetector
from models.ocr import NumberPlateOCR


# =========================================================
# Flask App
# =========================================================

app = Flask(__name__)

app.config.from_object(Config)
app.config["UPLOAD_FOLDER"] = "static/uploads"

init_db(app)

detector = NumberPlateDetector()
ocr = NumberPlateOCR()


# =========================================================
# HOME
# =========================================================

@app.route("/")
def home():
    return render_template("index.html")


# =========================================================
# DASHBOARD
# =========================================================

@app.route("/dashboard")
def dashboard():

    now = datetime.now()

    total_vehicles = VehicleRecord.query.count()

    today = VehicleRecord.query.filter(
        func.date(VehicleRecord.detected_at) == now.date()
    ).count()

    week_start = now - timedelta(days=7)

    weekly = VehicleRecord.query.filter(
        VehicleRecord.detected_at >= week_start
    ).count()

    month_start = now.replace(
        day=1,
        hour=0,
        minute=0,
        second=0,
        microsecond=0
    )

    monthly = VehicleRecord.query.filter(
        VehicleRecord.detected_at >= month_start
    ).count()

    latest_record = VehicleRecord.query.order_by(
        VehicleRecord.detected_at.desc()
    ).first()

    records = VehicleRecord.query.order_by(
        VehicleRecord.detected_at.desc()
    ).limit(5).all()

    return render_template(
        "dashboard.html",
        total_vehicles=total_vehicles,
        today=today,
        weekly=weekly,
        monthly=monthly,
        latest_record=latest_record,
        records=records
    )


# =========================================================
# DASHBOARD CHART API
# =========================================================

@app.route("/dashboard-data")
def dashboard_data():

    labels = []
    values = []

    now = datetime.now()

    for i in range(6, -1, -1):

        day = (now - timedelta(days=i)).date()

        labels.append(day.strftime("%a"))

        count = VehicleRecord.query.filter(
            func.date(VehicleRecord.detected_at) == day
        ).count()

        values.append(count)

    return jsonify({
        "labels": labels,
        "values": values
    })


# =========================================================
# RECOGNITION PAGE
# =========================================================

@app.route("/recognition")
def recognition():
    return render_template("recognition.html")


# =========================================================
# IMAGE UPLOAD
# =========================================================

@app.route("/upload", methods=["POST"])
def upload_image():

    if "vehicle_image" not in request.files:
        return jsonify({
            "success": False,
            "message": "No image selected."
        })

    image = request.files["vehicle_image"]

    if image.filename == "":
        return jsonify({
            "success": False,
            "message": "Please choose an image."
        })

    filename = secure_filename(image.filename)

    upload_folder = app.config["UPLOAD_FOLDER"]

    os.makedirs(upload_folder, exist_ok=True)

    image_path = os.path.join(upload_folder, filename)

    image.save(image_path)

    detected_image, cropped_plate, crop_filename = detector.detect_plate(image_path)

    if cropped_plate is None:
        return jsonify({
            "success": False,
            "message": "No number plate detected."
        })

    plate_number = ocr.read_plate(cropped_plate)

    new_record = VehicleRecord(
        plate_number=plate_number,
        image_name=filename
    )

    db.session.add(new_record)
    db.session.commit()

    return jsonify({

        "success": True,

        "plate_number": plate_number,

        "image_url": "/static/uploads/" + filename,

        "plate_image_url": "/static/crops/" + crop_filename,

        "detected_at": new_record.detected_at.strftime("%d-%b-%Y %I:%M:%S %p")

    })
 # =========================================================
# DATABASE
# =========================================================

@app.route("/database")
def database():

    # Search
    search = request.args.get("search", "").strip()

    # Date Filter
    date = request.args.get("date", "").strip()

    # Sort
    sort = request.args.get("sort", "newest")

    # Pagination
    page = request.args.get("page", 1, type=int)

    query = VehicleRecord.query

    # Search Filter
    if search:
        query = query.filter(
            VehicleRecord.plate_number.ilike(f"%{search}%")
        )

    # Date Filter
    if date:
        query = query.filter(
            func.date(VehicleRecord.detected_at) == date
        )

    # Sorting
    if sort == "oldest":
        query = query.order_by(
            VehicleRecord.detected_at.asc()
        )
    else:
        query = query.order_by(
            VehicleRecord.detected_at.desc()
        )

    # Pagination
    pagination = query.paginate(
        page=page,
        per_page=10,
        error_out=False
    )

    records = pagination.items

    # Statistics
    total_records = VehicleRecord.query.count()

    today_records = VehicleRecord.query.filter(
        func.date(VehicleRecord.detected_at) == datetime.now().date()
    ).count()

    latest_record = VehicleRecord.query.order_by(
        VehicleRecord.detected_at.desc()
    ).first()

    return render_template(
        "database.html",
        records=records,
        pagination=pagination,
        total_records=total_records,
        today_records=today_records,
        latest_record=latest_record,
        search=search,
        date=date,
        sort=sort
    )
# =========================================================
# DATABASE CHART DATA
# =========================================================

@app.route("/database-chart-data")
def database_chart_data():

    labels = []
    values = []

    now = datetime.now()

    for i in range(6, -1, -1):

        day = (now - timedelta(days=i)).date()

        labels.append(day.strftime("%a"))

        count = VehicleRecord.query.filter(
            func.date(VehicleRecord.detected_at) == day
        ).count()

        values.append(count)

    return jsonify({

        "labels": labels,

        "values": values

    })
    
# =========================================================
# DELETE RECORD
# =========================================================

@app.route("/delete/<int:id>")
def delete_record(id):

    record = VehicleRecord.query.get_or_404(id)

    db.session.delete(record)

    db.session.commit()

    return redirect("/database")
    # =========================================================
# DELETE SELECTED RECORDS
# =========================================================

@app.route("/delete-selected", methods=["POST"])
def delete_selected():

    ids = request.json.get("ids", [])

    if ids:

        VehicleRecord.query.filter(
            VehicleRecord.id.in_(ids)
        ).delete(synchronize_session=False)

        db.session.commit()

    return jsonify({
        "success": True
    })


# =========================================================
# CSV EXPORT
# =========================================================

# =========================================================
# CSV EXPORT
# =========================================================

@app.route("/export-csv")
def export_csv():

    records = VehicleRecord.query.order_by(
        VehicleRecord.id.asc()
    ).all()

    output = io.StringIO()

    writer = csv.writer(output)

    writer.writerow([
        "ID",
        "Plate Number",
        "Image Name",
        "Detected At"
    ])

    for record in records:

        writer.writerow([
            record.id,
            record.plate_number,
            record.image_name,
            record.detected_at.strftime("%d-%m-%Y %I:%M:%S %p")
        ])

    csv_data = output.getvalue()

    output.close()

    return Response(

        csv_data,

        mimetype="text/csv",

        headers={

            "Content-Disposition":
            "attachment; filename=vehicle_records.csv"

        }

    )


# =========================================================
# RUN
# =========================================================

if __name__ == "__main__":

    with app.app_context():
        db.create_all()

    app.run(debug=True)