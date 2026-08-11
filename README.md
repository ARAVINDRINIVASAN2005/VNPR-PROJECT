# 🚗 Vehicle Number Plate Recognition (VNPR) System

## 📌 Project Overview

The Vehicle Number Plate Recognition (VNPR) System is a web-based application developed using Flask, YOLOv8, EasyOCR, and PostgreSQL. It automatically detects vehicle number plates from uploaded images, extracts the plate text using Optical Character Recognition (OCR), and securely stores the recognition results in a PostgreSQL database.

The system also provides an interactive dashboard with real-time statistics, analytics, and database management features.

## ✨ Features

- Vehicle Image Upload
- Number Plate Detection using YOLOv8
- Number Plate Recognition using EasyOCR
- PostgreSQL Database Integration
- Dashboard with Live Statistics
- Search Vehicle Records
- Filter by Date
- Sort Records
- Pagination
- View Record Details
- Delete Individual Records
- Bulk Delete Records
- Export Records to CSV
- Detection Analytics Chart
- Responsive User Interface

## 🛠 Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript
- Chart.js
- Font Awesome

### Backend
- Python
- Flask

### Database
- PostgreSQL
- SQLAlchemy

### AI / Computer Vision
- YOLOv8
- EasyOCR
- OpenCV

### Tools
- VS Code
- Git
- GitHub

## 📁 Project Structure

```text
VNPR/
│
├── app.py
├── config.py
├── requirements.txt
├── README.md
├── best.pt
│
├── models/
├── static/
├── templates/
└── instance/
```
## ⚙ Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/VNPR.git
```

### Navigate to the project

```bash
cd VNPR
```

### Install dependencies

```bash
pip install -r requirements.txt
```

### Configure PostgreSQL

Update your database credentials in `config.py`.

### Run the application

```bash
python app.py
```

## 🚀 Usage

1. Launch the Flask application.
2. Open the Home page.
3. Navigate to the Recognition page.
4. Upload a vehicle image.
5. The system detects the number plate.
6. EasyOCR extracts the plate number.
7. Results are stored in PostgreSQL.
8. View statistics on the Dashboard.
9. Manage records in the Database page.

## 📸 Screenshots

### Home Page

![alt text](<Home page 2026-08-06 150504.png>)
---

### Dashboard

![alt text](<Dashboard page.png>)

---

### Recognition

![alt text](<Recogniton page.png>)

---

### Database

![alt text](<Database page.png>)

## 🚀 Future Improvements

- Live camera-based number plate detection
- Automatic vehicle type classification
- Multi-language number plate recognition
- Email notification system
- User authentication and role management
- Cloud deployment

## 👨‍💻 Developer

**Aravind Srinivasan**

B.Sc. Computer Science

GitHub:
https://github.com/ARAVINDRINIVASAN2005
Email:
Abiaravindsri@gmail.com

## 📄 License

This project is developed for academic purposes.