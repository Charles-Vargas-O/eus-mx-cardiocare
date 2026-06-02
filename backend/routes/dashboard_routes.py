from flask import Blueprint

from flask_jwt_extended import (
    jwt_required
)

from backend.models.paciente_model import Paciente
from backend.models.usuario_model import Usuario

dashboard_bp = Blueprint(
    "dashboard",
    __name__
)

@dashboard_bp.route(
    "/dashboard",
    methods=["GET"]
)

@jwt_required()

def dashboard():

    total_pacientes = (
        Paciente.query.count()
    )

    total_medicos = (
        Usuario.query.count()
    )

    pacientes = (
        Paciente.query.all()
    )

    prioritarios = []

    for p in pacientes:

        tipo =p.tipo_sangre or ""

        sexo =p.sexo or ""

        nombre =f"{p.nombre_s} {p.apellido_paterno}"

        if tipo in ["O-", "A-"]:

         prioritarios.append({

        "nombre":
        nombre,

        "riesgo":
        "ALTO",

        "detalle":
        f"Tipo sanguíneo {tipo}"

    })
         prioritarios = prioritarios[:3]

        if tipo in ["O-", "A-"]:

         prioritarios.append({

        "nombre":
        nombre,

        "riesgo":
        "ALTO",

        "detalle":
        f"Tipo sanguíneo {tipo}"

    })

    return {

        "pacientes":
        total_pacientes,

        "medicos":
        total_medicos,

        "consultas_hoy":
        34,

        "riesgo_alto":
        len(prioritarios),

        "prioritarios":
        prioritarios,

        "grafica": {

            "labels": [
                "Lun",
                "Mar",
                "Mié",
                "Jue",
                "Vie",
                "Sáb",
                "Dom"
            ],

            "data": [
                5,
                8,
                6,
                10,
                7,
                12,
                total_pacientes
            ]
        }
    }
