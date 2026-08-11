from models.db import db
from datetime import datetime


class VehicleRecord(db.Model):

    __tablename__ = "vehicle_records"

    id = db.Column(db.Integer, primary_key=True)

    plate_number = db.Column(db.String(30), nullable=False)

    image_name = db.Column(db.String(255))

    detected_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )