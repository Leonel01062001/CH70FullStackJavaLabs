// Refer to Task 7 in your Instructions to complete this task

let buzzWords = [
    "Fizz",
    "Buzz",
    "Woof",
    "Bark",
    "Awoo",
    "Bang"
  ];

let secuencia = [];

let numeros =  [3, 5, 7, 11, 13, 17];
  
  for (let i = 1; i < 105; i++) {
    let resultado = "";
    for (let j = 0; j < numeros.length; j++) {
      if (i%numeros[j] === 0) {
        resultado = resultado + buzzWords[j];
      }
    }
    if (resultado === "") {
      secuencia.push(i)
    }else{
      secuencia.push(resultado);
    }
  };

console.log(secuencia);