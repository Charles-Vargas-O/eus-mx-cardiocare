import pandas as pd
import time

inicio = time.time()

df = pd.read_csv(
    "pacientes_hpc.csv"
)

# pacientes de alto riesgo
df["riesgo"] = (
    (df["edad"] > 60) &
    (df["presion"] > 140) &
    (df["frecuencia_cardiaca"] > 100)
)

resultado = df.groupby(
    "riesgo"
).size()

fin = time.time()

print(resultado)

print(
    f"Tiempo secuencial: {fin - inicio:.2f} segundos"
)