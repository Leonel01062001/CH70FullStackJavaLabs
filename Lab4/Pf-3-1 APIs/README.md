# Reto: Consumo de una API REST con Python

## Objetivo

En este reto aprenderás a realizar una petición **HTTP GET** a una API pública utilizando Python y la librería `requests`.

Deberás implementar una función que consulte un episodio de la serie **Rick and Morty** y devuelva la información obtenida.

---

## API a utilizar

Se utilizará la API pública de Rick and Morty.

Documentación:

https://rickandmortyapi.com/documentation#get-a-single-episode

Endpoint:

```text
https://rickandmortyapi.com/api/episode/{id}
```

Donde `{id}` representa el identificador del episodio.

Por ejemplo:

```text
https://rickandmortyapi.com/api/episode/1
```

---

## Estructura del proyecto

```
.
├── main.py
├── test.py
└── README.md
```

---

## Tu tarea

En el archivo `main.py` implementa la siguiente función:

```python
def episode_fetch(id):
    pass
```

La función debe:

- Recibir como parámetro el **id** de un episodio.
- Realizar una petición **GET** al endpoint correspondiente.
- Convertir la respuesta a formato JSON.
- Devolver el resultado.

> **Importante:** La función debe devolver un diccionario de Python obtenido mediante la respuesta de la API.

---

## Requisitos

Para resolver el reto deberás utilizar:

- Librería `requests`

Si no la tienes instalada ejecuta:

```bash
pip install requests
```

---

## Información útil

La API devuelve información como la siguiente:

```json
{
    "id": 1,
    "name": "Pilot",
    "air_date": "December 2, 2013",
    "episode": "S01E01",
    "characters": [
        ...
    ]
}
```

Puedes acceder a cualquier dato utilizando su clave.

Por ejemplo:

```python
respuesta["id"]
respuesta["name"]
respuesta["episode"]
```

---

## Ejecutar las pruebas

Una vez implementada la función, ejecuta las pruebas con:

```bash
pytest test.py
```

Si todo está correcto, todas las pruebas deberán aprobarse.

---

## Recursos

- Requests para Python:
  https://requests.readthedocs.io/

- Documentación de la API:
  https://rickandmortyapi.com/documentation

---

## Conceptos que practicarás

- Consumo de APIs REST.
- Método HTTP GET.
- Uso de la librería `requests`.
- Conversión de respuestas JSON.
- Manejo de diccionarios en Python.
- Pruebas unitarias con `pytest`.

¡Mucho éxito!