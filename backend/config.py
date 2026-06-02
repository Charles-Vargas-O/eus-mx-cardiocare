import os

class Config:

    SECRET_KEY = os.getenv(
        "SECRET_KEY",
        "EUSMX_CARDIOCARE_2026_SUPER_SECRET"
    )

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "postgresql://postgres:Cielo34@localhost:5432/cardiologia"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False