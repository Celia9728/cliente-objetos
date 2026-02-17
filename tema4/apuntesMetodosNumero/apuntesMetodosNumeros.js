// isInteger

let numero1 = 4.5;
console.log(Number.isInteger(numero1));

//toFixed
// Devuelve un String
let pi = 3.1415;
let redondeo = Number(pi.toFixed(2));
console.log(redondeo + 1);

// toPrecision
// Devuelve un String
let numDecimal = 25.3458; // Te coge por posicion y redondea el ultimo
let numPrecision = numDecimal.toPrecision(4);
console.log(numPrecision + 1); // 25.34

// toString
// Convierte en String
let num = 255;
let cadena = num.toString();
console.log(cadena);

//isNaN
let x = "casa";
console.log(isNaN(x)); // true

// FORMULA RANDOM
// valorInicial + parseInt(Math.random() * (valorFinal - valorInicial) +1);

// CONDICIONALES

// if
let precio = 600;
if (precio < 1000) {
  console.log("Hemos entrado en el if");
} else {
  console.log("No hemos entrado");
}

// if-elseif
var dia = prompt("Que dia de la semana es?");

if (dia == "lunes") {
  console.log("Buenas, hoy es lunes");
} else if (dia == "martes") {
  console.log("Buenas, hoy es martes");
} else if (dia == "miercoles") {
  console.log("Buenas, hoy es miercoles");
} else {
  console.log("Es otro dia");
}

// Switch
var dia = prompt("Que dia de la semana es?");

switch (dia) {
  case "lunes":
    console.log("Buenas, hoy es lunes");
    break;
  case "martes":
    console.log("Buenas, hoy es martes");
    break;
  case "miercoles":
    console.log("Buenas, hoy es miercoles");
    break;
  default:
    console.log("Es otro dia");
    break;
}




