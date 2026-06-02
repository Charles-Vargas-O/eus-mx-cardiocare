from pyspark.sql import SparkSession
from pyspark.sql.functions import col
import time

spark = SparkSession.builder \
    .appName("EUS_HPC") \
    .getOrCreate()

inicio = time.time()

df = spark.read.csv(
    "pacientes_hpc.csv",
    header=True,
    inferSchema=True
)

df_riesgo = df.withColumn(

    "riesgo",

    (
        (col("edad") > 60) &
        (col("presion") > 140) &
        (col("frecuencia_cardiaca") > 100)
    )

)

resultado = df_riesgo.groupBy(
    "riesgo"
).count()

resultado.show()

fin = time.time()

print(
    f"Tiempo paralelo Spark: {fin - inicio:.2f} segundos"
)

spark.stop()