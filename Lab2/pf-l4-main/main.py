while(True):
    print("Eliga una de las siguientes opciones:")
    print("Para sumar presione (+)")
    print("Para restar presione (-)")
    print("Para multiplicar presione (*)")
    print("Para dividir presione (/)")
    print("Para obtener el residuo de la division presione (%)")
    print("Para sumar 3 numeros presione (3)")
    print("Para hacer operaciones completas presione (mix)")
    print("Para salir presione (x)")
    opcion = input()

    if(opcion == "x"):
        break
    elif(opcion == "3"):
        a = int(input("Ingrese el primer operando: "))
        b = int(input("Ingrese el segundo operando: "))
        c = int(input("Ingrese el tercer operando: "))
        print(f"El resultado de la suma es: {a+b+c}")
    elif(opcion == "mix"):
        operacion = input("Escribe la operación completa: ")
        resultado = eval(operacion)
        print(f"El resultado es: {resultado}")
    else:
        a = int(input("Ingrese el primer operando: "))
        b = int(input("Ingrese el segundo operando: "))

        if(opcion == "+"):
            print(f"El resultado de la suma es: {a+b}")
        elif(opcion == "-"):
            print(f"El resultado de la resta es: {a-b}")
        elif(opcion == "*"):
            print(f"El resultado de la multiplicacion es: {a*b}")
        elif(opcion == "/"):
            if(b==0):
                print("No se puede dividir entre 0")
            else:
                print(f"El resultado de la division es: {a/b}")
        elif(opcion == "%"):
            if(b==0):
                print("No se puede dividir entre 0")
            else:
                print(f"El residuo de la division es: {a%b}")


    

    



