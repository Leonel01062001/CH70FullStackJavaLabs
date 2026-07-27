// Refer to Task 6 in your Instructions to complete this task

console.log("Quieres elegur el numero de lineas a imprimir(presiona '1') o una linea especifica(presiona '2')");
const prompt = require("prompt-sync")();
let seleccion = parseInt( prompt());
let secuencia = [];

if (seleccion == 1){
  let numeroDeLineas = parseInt(prompt("Cuantas lineas imprimiremos?"));
  
  for (let i = 1; i <= numeroDeLineas; i++) {
    let resultado = "";
    if (i % 3 === 0) {
      resultado += "Fizz";
    }
    if (i % 5 === 0) {
      resultado += "Buzz";
    }
    if (i % 7 === 0) {
      resultado += "Woof";
    }
    if (resultado === "") {
      secuencia.push(i);
    } else {
      secuencia.push(resultado);
    }
  }

}else if(seleccion == 2){
  let lineaObj = parseInt(prompt("Que linea se imprime?"));
  let resultado = "";
    if (lineaObj % 3 === 0) {
      resultado += "Fizz";
    }
    if (lineaObj % 5 === 0) {
      resultado += "Buzz";
    }
    if (lineaObj % 7 === 0) {
      resultado += "Woof";
    }
    if (resultado === "") {
      secuencia.push(i);
    } else {
      secuencia.push(resultado);
    }
}else{
  console.log("Opcion invlaida");
}

console.log(secuencia);