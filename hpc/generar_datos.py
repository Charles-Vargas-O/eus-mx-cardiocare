import pandas as pd
import numpy as np

# cantidad de registros
n = 10_000_000

df = pd.DataFrame({
    "id_paciente": np.arange(n),

    "edad": np.random.randint(
        1, 100, n
    ),

    "peso": np.random.uniform(
        40, 120, n
    ),

    "presion": np.random.randint(
        80, 200, n
    ),

    "frecuencia_cardiaca": np.random.randint(
        50, 180, n
    ),

    "temperatura": np.random.uniform(
        35, 40, n
    )
})

df.to_csv(
    "pacientes_hpc.csv",
    index=False
)

print("Dataset generado")
print(df.head())
