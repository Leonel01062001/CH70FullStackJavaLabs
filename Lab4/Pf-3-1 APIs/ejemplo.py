# Módulo requests
import requests

response = requests.get("https://rickandmortyapi.com/api/character/373")

# Respuesta en crudo
content = response.content

# Respuesta estilizada
unmuscular = response.json()

# mostrando la información
print(content)
print(unmuscular)