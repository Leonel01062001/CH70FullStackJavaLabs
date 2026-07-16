def main():
  print("Hello learners!")
  numero = int(input("Enter a number: "))
  trivia_fetch(numero)

  print("Trivia result:")
  print(f"Number: {trivia_fetch(numero)['number']}")
  print(f"Text: {trivia_fetch(numero)['text']}")
  print(f"Found: {trivia_fetch(numero)['found']}")

def trivia_fetch(num):
    return {
        "text": f"{num} es el número más mágico de la hisotria.",
        "number": num,
        "found": True
    }


if __name__=="__main__":
  main()