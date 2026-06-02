import pandas as pd
import time
from multiprocessing import Pool, cpu_count

def procesar_chunk(chunk):

    riesgo = (
        (chunk["edad"] > 60) &
        (chunk["presion"] > 140) &
        (chunk["frecuencia_cardiaca"] > 100)
    )

    return riesgo.value_counts()

if __name__ == "__main__":

    inicio = time.time()

    chunks = pd.read_csv(
        "pacientes_hpc.csv",
        chunksize=500_000
    )

    with Pool(processes=4) as pool:

        resultados = pool.map(
            procesar_chunk,
            chunks
        )

    total = sum(resultados)

    fin = time.time()

    print(total)

    print(
        f"Tiempo paralelo multiprocessing: {fin - inicio:.2f} segundos"
    )

    print(
        f"Núcleos usados: {min(4, cpu_count())}"
    )