import tensorflow as tf
import time

print("GPUs disponibles:")
print(tf.config.list_physical_devices('GPU'))

# Crear matrices grandes
size = 5000

with tf.device('/GPU:0'):

    inicio = time.time()

    a = tf.random.normal([size, size])
    b = tf.random.normal([size, size])

    c = tf.matmul(a, b)

    fin = time.time()

print(c)
print(f"Tiempo GPU: {fin - inicio:.2f} segundos")