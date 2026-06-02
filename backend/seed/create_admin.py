import sys
import os

sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)

from app import app

from backend.database import db

#from models.user_model import User

from werkzeug.security import generate_password_hash

with app.app_context():

    admin = User(

        nombre="Administrador",

        correo="admin@eusmx.com",

        password=generate_password_hash("admin123"),

        rol="admin",

        especialidad="Administración"
    )

    db.session.add(admin)

    db.session.commit()

    print("ADMIN CREADO")
