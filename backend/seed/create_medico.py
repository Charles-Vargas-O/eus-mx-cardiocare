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

from backend.models.usuario_model import Usuario

from werkzeug.security import (
    generate_password_hash
)

with app.app_context():

    medico = Usuario(

        id_institucion = 1,

        nombre_usuario =
        "Dr. Cardiología",

        email =
        "cardio@eusmx.com",

        password_hash =
        generate_password_hash(
            "cardio123"
        ),

        rol = "cardiologo",

        cedula_profesional =
        "CARDIO2026",

        estatus = "activo"
    )

    db.session.add(medico)

    db.session.commit()

    print("MEDICO CREADO")
