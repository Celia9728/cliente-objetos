// Lo normal es definir antes las funciones y luego consumirlas abajo

function Saludar() {
  alert("Hola");
}

function Suma(x, y) {
  return x + y;
}

function Operar() {
  let numero1 = parseFloat(prompt("Introduce el primer numero"));
  let numero2 = parseFloat(prompt("Introduce el segundo numero"));

  // No hace falta ponerle parametros porque las variables actuan como globales dentro
  // de la funcion y se comporta como un if.
  /*function suma() {
    return numero1 + numero2;
  }*/

  let suma = Sumar(numero1, numero2);
  console.log(suma);
}

let mensaje = "Hola";
function Mostrar() {
  if (true) {
    let x = 10;
    alert(mensaje); // 10
  }
  console.log(x); // Error
}

console.log(mensaje);
