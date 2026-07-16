import requests

def episode_fetch(id):
    response = requests.get(f"https://rickandmortyapi.com/api/episode/{id}")
    data = response.json()

    return{
        "id": data["id"],
        "name": data["name"],
        "air_date": data["air_date"],
        "episode": data["episode"],
    }

def main():
    id_episodio = int(input("Ingrese el número del episodio: "))
    print(episode_fetch(id_episodio))

if __name__ == "__main__":
    main()