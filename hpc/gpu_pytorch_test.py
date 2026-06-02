import torch
import time

print("CUDA disponible:", torch.cuda.is_available())
print("GPU:", torch.cuda.get_device_name(0) if torch.cuda.is_available() else "No detectada")

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

size = 8000

a = torch.randn(size, size, device=device)
b = torch.randn(size, size, device=device)

if device.type == "cuda":
    torch.cuda.synchronize()

inicio = time.time()

c = torch.matmul(a, b)

if device.type == "cuda":
    torch.cuda.synchronize()

fin = time.time()

print(c)
print(f"Tiempo de multiplicación matricial en {device}: {fin - inicio:.4f} segundos")