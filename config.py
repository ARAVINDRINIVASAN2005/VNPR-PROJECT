import os


class Config:
    # Flask Secret Key
    SECRET_KEY = "vnpr_secret_key"

    # PostgreSQL Database Configuration
    SQLALCHEMY_DATABASE_URI = "postgresql://postgres:3924@localhost:5432/vnpr_db"

    # Disable unnecessary tracking
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # Upload Folder
    UPLOAD_FOLDER = os.path.join("static", "uploads")

    # Maximum Upload Size (16 MB)
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024