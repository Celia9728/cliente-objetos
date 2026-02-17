// Ejercicio 1

function ejercicio1() {
  let edad = Number(prompt("QUe edad tiene?"));
  let saldoInicial = 100;

  if (edad >= 18) {
    alert(`Bienvenido ha obtenido un salgo inicial de ${saldoInicial}`);
  } else {
    alert(`No puede acceder por ser menor de edad`);
  }

  alert(
    edad >= 18
      ? `Bienvenido ha obtenido un salgo inicial de ${saldoInicial}`
      : `No puede acceder por ser menor de edad`
  );
}

// Ejercicio2
function ejercicio2() {
  let numero = parseInt(prompt("Introduce el numero"));

  while (isNaN(numero)) {
    numero = parseInt(prompt("Introduce el numero"));
  }

  let contador = 1;
  let cadena = "";

  while (contador <= numero) {
    cadena =
      contador < numero ? (cadena += contador + ", ") : (cadena += contador);
    contador++;
  }
  console.log(cadena);
}

// Ejercicio 3

function ejercicio3() {
  let MIN = 1;
  let MAX = 5;

  let numero;

  do {
    numero = parseInt(prompt("Introduce el numero"));
  } while (numero < MIN || numero > MAX || isNaN(numero));

  console.log(`El numero elegido es ${numero}`);
}

// Ejercicio4
function ejercicio4() {
  let MIN = 1;
  let numeroPositivo;

  do {
    numeroPositivo = parseInt(prompt("Introduce el numero"));
  } while (numeroPositivo < MIN || isNaN(numeroPositivo));

  for (let index = 1; index < 11; index++) {
    console.log(`${numeroPositivo} x ${index} = ${numeroPositivo * index}`);
  }
}

function ejercicio5() {
  cadena = "";
  for (let index = 1; index <= 6; index++) {
    cadena += `<h${index}> Encabezado de nivel ${index} </h${index}>`;
  }
  document.writeln(cadena);
}
