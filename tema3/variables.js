// Declarando variables
let miNombre;
var miEdad;

miNombre = "Mari Celi";
miEdad = 47;

console.log("Me llamo " + miNombre + " y tengo " + miEdad + " años");

miNombre = 50;

console.log("Me llamo " + miNombre + " y tengo " + miEdad + " años");

// var
function miFuncion() {
  var x = 2;
  if (true) {
    x = 10;
    var y = 4;
  }

  console.log(x); // 10
  console.log(y); // 4
  console.log(miEdad); // 47
}
miFuncion();

// let
function miFuncion2() {
  if (true) {
    let z = 20;
  }
  console.log(z); // No se ve porque esta definido dentro del if.
}
// miFuncion2();

// const
const PI = 3.1416;
// PI = 3; -- PETA

if (true) {
  const E = 2.79;
  console.log(E);
}

// Para saber el tipo de la variable
console.log(miNombre);
miNombre = "casa";
console.log(miNombre);

// Tipo de dato Number

let entero = 198;
let decimal = 0.21;

let octal = 0o2765;
console.log(octal);

let hexadecimal = 0xab12;
console.log(hexadecimal);

let z = 4 / "casa";
console.log(z);

console.log("hola");

if (isNaN(z)) {
  console.log("te has equivocado");
}

// String
let cadena = "Esto es una prueba";
let otraCadena = "Esto es \n otra cadena";
console.log(cadena);

// En la Q+ no se ve bien pero en el navegador si.
console.log(otraCadena);

// Template String: nueva forma de definir cadenas
let miCadena = `esto es una prueba`;
console.log(miCadena);

miCadena = `Prueba saltando
a otra linea`;
console.log(miCadena); // Se ve en el navegador

let nombre = "Mari Celia";
let asignatura = "Cliente";
let texto = `Mi nombre es ${nombre} y doy la asignatura de ${asignatura}`;
console.log(texto);

console.log("9" * 3);
console.log(3 + "2");
console.log("Hola" * 3);

let numero1 = 3;
let numero2 = "2";

let suma = numero1 + Number(numero2);
console.log(suma);

suma = Number("3") + Number("2");
console.log(suma);

let a = 2;
let b = 3;
console.log(String(a) + String(b));

console.log(Number("casa"));

