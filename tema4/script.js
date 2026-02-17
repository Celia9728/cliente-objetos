console.log("Mensaje para guiarme");
console.info("Mensaje de informacion");
console.warn("Mensaje de aviso");
console.error("Mensaje de error");

console.groupCollapsed("Bloque1");
console.warn("Mensaje aviso");
console.info("Mensaje de aviso");
console.error("Mensaje de error");
console.groupEnd();

function LimpiarConsola() {
  console.clear();
}

// alert("Esto es un mensaje de alerta");

// let respuesta = confirm("¿Quieres borrar?");
// console.log(respuesta);

//if(respuesta){
//   LimpiarConsola();
//}

let usuario;

usuario = prompt("Introduce tu nombre"); // String

alert("Tu nombre es " + usuario);

let edad, futuro;
edad = parseInt(prompt("Introduce tu edad")); // parseInt para convertir a enteros
futuro = edad + 10;
console.log(futuro);


function AlertaNormal() {
    alert("Hola mundo")
}

function DocumentWrite() {
    document.writeln("<h1>Hola mundo</h1>"); // Te borra el html y lo sustituye por el contenido
}

let numero = 4;

console.log(typeof numero); // Para saber de que tipo es
