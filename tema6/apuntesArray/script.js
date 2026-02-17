// Definir un array
let miArray = new Array(3);

// Inicialización del array
miArray[0] = 155;
miArray[1] = 4;
miArray[2] = 499;

console.log(miArray);

// Acceder a las posiciones
console.log(miArray[0]);
console.log(miArray[1]);
console.log(miArray[2]);

// Longitud de un array
console.log(`La longitud del array es ${miArray.length}`);

// Declara e inicializar
let diasSemana = new Array(
  "Lunes",
  "Martes",
  "Miercoles",
  "Jueves",
  "Viernes",
  "Sabado",
  "Domingo"
);
console.log(diasSemana);
console.log(diasSemana.length);

// Distintos tipos de datos en un mismo array
var mezcla = new Array("Lunes", 3.1425, true, 27);
console.log(mezcla);

console.log(typeof mezcla[0]);
console.log(typeof mezcla[1]);
console.log(typeof mezcla[2]);

// Bucle for para recorrer un array
for (let i = 0; i < diasSemana.length; i++) {
  console.log(diasSemana[i]);
}

// Dinamismo de los arrays
let nuevoArray = new Array(2);

nuevoArray[0] = "Colombia";
nuevoArray[1] = "Estados Unidos";

nuevoArray[5] = "Brasil";

console.log(nuevoArray);
for (let i = 0; i < nuevoArray.length; i++) {
  console.log(`Posicion ${i} del array: ${nuevoArray[i]}`);
}

let otroArray = new Array();

let cadenaBuscada = "Miercoles";
let i = 0;

while (diasSemana[i] != cadenaBuscada && i < diasSemana.length) {
  i++;
}

if (i == diasSemana.length) {
  console.log("No has encontrado la cadena");
} else {
  console.log(`Has encontrado la cadena en la posición: ${i}`);
}

// NUEVA FORMA DE DECLARAR ARRAY
// Definicion con notacion JSON

let arrayJSON = ["a", "e", "i", "o", "u"];
console.log(arrayJSON);

let arrayVacio = [];
console.log(arrayVacio);

// FUNCIONES

// concat
let vocales = ["a", "e", "i", "o", "u"];
let nuevo = vocales.concat(1, 2, 3, 4, 5); // crea un nuevo array añadiendo los nuevos elementos

console.log(nuevo);
console.log(vocales);

let numeros = [7, 8, 9, 1, 2];
let otroArrayy = vocales.concat(numeros); // Tambien puedes concatenar con otros arrays
console.log(otroArrayy);

// pop()
let ultima = vocales.pop(); // Elimina el ultimo elemento y te lo devuelve
console.log(vocales);
console.log("El ultimo elemento era " + ultima);
console.log(vocales.length);

// push
vocales.push("u"); // Añade un elemento alfinal del array
console.log(vocales);

// shift()
// Te quita el primer elemento, te hace el array mas corto y te los mueve de posicion.
// Te devuelve el primer elemento
let primera = vocales.shift();
console.log(vocales);
console.log("EL primer elemento era " + primera);

// unshift
vocales.unshift("a"); // Meter un elemento al principio del array
console.log(vocales);

// splice
//Te elimina y te reordena
//Ejemplo para eliminar a partir de una posicion
let arr = [1, 2, 3, 4, 5];
arr.splice(1, 2); // posicion, cuantos
console.log(arr);

//Añadir elementos a partir de una posicion
arr = [1, 2, 3];
arr.splice(1, 0, 10, 20); // posicion, 0 para no borrar ,elementos añadir
console.log(arr);

// Añadir elementos
arr = [1, 2, 3];
let nuevooArray = [40, 50, 60]; // Añadir al primer array
console.log(arr);
arr.splice(1, 0, nuevooArray); // Te lo convierte en una matriz. La primera posicion para el array 1 y el segundo para el array 2
console.log(arr);

//Reemplazar
arr = [1, 2, 3];
console.log(arr);
// Te borra 2 elementos desde la posicion 1 y te añade los otros 2 elementos
arr.splice(1, 2, 10, 20); // posicion, cantidad, elementos añadir
console.log(arr);

// slice()
// Devuelve una porcion del array

arr = [1, 2, 3, 4, 5];

let subArray = arr.slice(1, 3); // inicio, final(no incluye esa posicion)
console.log(subArray);
console.log(arr);

subArray = arr.slice(2); // Llega hasta el final
console.log(subArray);

// split
let cadenaMeses = "Jan,Feb,Mar,Apr,Jun,Jul,Aug";
let arrayCadenas = cadenaMeses.split(","); // Te devuelve un array con las palabras y la separacion es la coma
console.log(arrayCadenas);

let cadenaAPI = "clave:4567";
let arrayAPI = cadenaAPI.split(":");
console.log("La clave es " + arrayAPI[1]);

// join
// Te devuelve una cadena con el separador que le pongas
vocales = ["a", "e", "i", "o", "u"];
let cadena1 = vocales.join(",");
let cadena2 = vocales.join("-");
let cadena3 = vocales.join(" ");
console.log(cadena1);
console.log(cadena2);
console.log(cadena3);

// reverse
// Toma el array y reordena los elementos de una forma inversa

vocales.reverse();
console.log(vocales);

// METODOS PARA LOS ELEMENTOS DE UN ARRAY

// some()
// Comprueba si ALGUN elemento del array cumple la condicion que se le pasa como parametro.
// Devuelve true si algun elemento cumple la condicion y false si no es asi.
let lista = [2, 4, 6, 8, 20, 30, 5];

function mayorEdad(elemento) {
  if (elemento >= 18) {
    return true;
  } else {
    false;
  }
}

console.log(lista.some(mayorEdad));
if (lista.some(mayorEdad)) {
  console.log("Hay algun mayor de edad");
} else {
  console.log("No hay mayores de edad");
}

// EJERCICIO DE EJEMPLO

let contraseniasProhibidas = ["123456", "password", "qwerty"];

function comprobarContrasenia(contrasenia) {
  return contrasenia == contraseniaUsuario ? true : false;
}

/*let contraseniaUsuario = prompt("Introduce la contraseña");

let contrasenia = contraseniasProhibidas.some(comprobarContrasenia)
  ? "Contraseña insegura, elige otra"
  : "Contraseña valida";

console.log(contrasenia);*/

// every
/**
 * Comprueba si TODOS los elementos del array cumplen la condicion
 * que se le pasa como parámetro. Devuelve true si todos los
 * elementos la cumple o false si no es asi.
 */

lista = [2, 4, 6, 8, 20, 30, 5, 9, 10];
function mayorEdad2(elemento) {
  if (elemento >= 18) {
    return true;
  } else {
    false;
  }
}

if (lista.every(mayorEdad2)) {
  console.log("Todos son mayores de edad");
} else {
  console.log("Hay algun menor de edad");
}

// EJERCICIO DE EJEMPLO
let notas = [5, 2, 7, 10, 8, 3];

function estaAprobado(nota) {
  return nota >= 5 ? true : false;
}

let estanAprobados = notas.every(estaAprobado)
  ? "Toda la clase ha aprobado"
  : "Hay algun suspenso en la clase";

console.log(estanAprobados);

// filter
/**
 * Permite filtrar los elementos de un array bajo unos criterios
 * y nos devuelve un nuevo array.
 * */
let listaNumeros = [2, 5, 6, 7, 20, 40, 29, 30, 4, 6];

function mayorDiez(numero) {
  return numero > 10;
}

let arrayFiltrado = listaNumeros.filter(mayorDiez);
console.log(arrayFiltrado);

// Ejercicio

let arrayNumeros = [5, 10, 6, 14, 2, 9, 3, 17];

function esPar(numero) {
  return numero % 2 == 0;
}

let arrayPares = arrayNumeros.filter(esPar);
console.log(arrayPares);

// forEach()
// Recorre todos los elementos del array y ejecutar una funcion con cada uno de ellos.
// No devuelve nada
// Se usa cuando quieres imprimir o hacer algo con los elementos pero no necesitas un nuevo array
// Ademas del valor coge tambien la posicion
// Primer parametro para el valor y el segundo para la posicion(opcional)

// Ejemplo
let asignaturas = ["Cliente", "Servidor", "Proyecto"];

function mostrarAsignaturas(asignatura, pos) {
  console.log("He aprobado " + asignatura);
  console.log(`${pos + 1}: He aprobado ${asignatura}`);
}
asignaturas.forEach(mostrarAsignaturas);

// Ejemplo 2
let numeros2 = [1, 2, 3, 4, 5];
let resultado = [];

function multiplicarDos(numero) {
  resultado.push(numero * 2);
}

numeros2.forEach(multiplicarDos);
console.log(resultado); // 2, 4, 6, 8, 10

// Un supermecado guarda en un array los precios de los productos
// comprados por un cliente. Se requiere calcular el total de la compra.
// - Crea un array con varios precios.
// - Recorre el array con .forEach() y ve acumulando el total.
// - Muestra en consola el total de la compra.

let preciosProductos = [5, 2, 7.6, 9, 12];
let precioTotal = 0;

function sumaProductosPrecio(precio) {
  precioTotal += precio;
}
preciosProductos.forEach(sumaProductosPrecio);

console.log("Precio: " + precioTotal);
otal 
// map()
/**
 * Obtiene un nuevo array con los elementos del array original
 * transformados segun indique la funcion que se le pasa como parametro.
 * Se aplica una accion sobre el valor correspondiente y el resultado
 * se guarda en el array resultante.
 * Usar map obtenemos siempre un array con la misma longitud que el
 * array que se recorre.
 * may y forEach se pueden confundir. AMbos funcionan de forma similar salvo que
 * map devuelve un array.
 */

listaNumeros = [1, 5, 23, 4, 12, 45, 78, 8, 8.9, 10, 11, 2.4, 10.1, 84, 6];
function doblar(elemento) {
  return elemento * 2;
}
let arrayDoblado = listaNumeros.map(doblar);
console.log(arrayDoblado);

// Ejemplo
/**
 * Un programa debe convertir una lista de temperaturas en grados Celsius a grados
 * Fahrenheit:
 * - Crea un array con varias temperaturas en Celsius
 *  Usa .map() con una funcion para transformarlas a Fahrenheit
 * - Muestra en consola el nuevo array con las temperaturas
 * convertidas.
 */

let listaCelsius = [26, 39, 2, 6.5];

function celsiusConvertirFahrenheit(grados) {
  return grados * (9 / 5) + 32;
}

let arrayFahrenheit = listaCelsius.map(celsiusConvertirFahrenheit);
console.log(arrayFahrenheit);
