def main():
  print("Hello learners!")
  #numeros = [5,2,6]
  #print(addmultiplenumbers(numeros))
  #print(multiplymultiplenumbers(numeros))

  #print(isiteven(9))
  #print(isitaninteger(8))
def addmultiplenumbers(num):
  res = 0
  for number in num:
    res = res + number
  return res

def multiplymultiplenumbers(num):
  res = 1
  for number in num:
    res = res * number
  return res

def isiteven(num):
  return num%2 == 0

def isitaninteger(num):
  aux = num - int(num)
  if aux == 0:
    return True
  else:
    return False

if __name__=="__main__":
  main()

