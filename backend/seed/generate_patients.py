import sys
import os

sys.path.append(
    os.path.dirname(
        os.path.dirname(
            os.path.abspath(__file__)
        )
    )
)

from faker import Faker

from random import randint, choice

from app import app

from backend.database import db

from backend.models.patient_model import Patient

fake = Faker('es_MX')

with app.app_context():

    for i in range(25000):

        paciente = Patient(

            nombre=fake.first_name(),

            apellido=fake.last_name(),

            edad=randint(30,90),

            sexo=choice([
                "Masculino",
                "Femenino"
            ]),

            curp=fake.bothify(
                text='????######??????##'
            ),

            nss=str(
                randint(
                    1000000000,
                    9999999999
                )
            ),

            telefono=fake.phone_number(),

            direccion=fake.address(),

            diabetes=choice([
                True,
                False
            ]),

            hipertension=choice([
                True,
                False
            ]),

            peso=randint(45,120),

            altura=round(
                randint(140,200)/100,
                2
            ),

            presion_arterial=
            f"{randint(100,180)}/{randint(60,120)}",

            colesterol=randint(120,320),

            frecuencia_cardiaca=
            randint(55,140),

            fumador=choice([
                True,
                False
            ]),

            antecedentes_cardiacos=
            choice([
                True,
                False
            ]),

            imc=round(
                randint(18,40),
                1
            ),

            medico_id=1
        )

        db.session.add(paciente)

        if i % 1000 == 0:

            db.session.commit()

            print(f"{i} pacientes insertados")

    db.session.commit()

    print("25,000 PACIENTES CARDIOLÓGICOS GENERADOS")
