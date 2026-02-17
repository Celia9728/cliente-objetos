//--------- FUNCIONES -----------

// VERIFICAR TODOS LOS NUMEROS PARES --> Ejercicio 4
function todosPares(array) {
  let contador = 0;

  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 != 0) {
      contador++;
    }
  }

  return contador == 0 ? true : false;
}

// ENCONTRAR EN EL ARRAY --> Ejercicio 6
function encontrarCaracter(array, caracter) {
  estaCaracter = false;

  for (let i = 0; i < array.length; i++) {
    if (array[i] === caracter) {
      estaCaracter = true;
    }
  }

  return estaCaracter;
}

// ARRAY EN CADENA --> Ejercicio 7
function listar(array) {
  let cadena = "";
  for (let i = 0; i < array.length; i++) {
    cadena =
      i != array.length - 1 ? (cadena += array[i] + "-") : (cadena += array[i]);
  }
  return cadena;
}

/**
 * Ejercicio 1: Escribe una función que sume todos los elementos de
 * un array de números.
 * - Define un array de 5 elementos.
 * - Pide al usuario los valores correspondientes a cada uno de los
 * elementos del array
 * - Muestra la suma de dichos elementos. Calcula la suma recorriendo
 * el array y muéstrala por consola
 */
function ejercicio1() {
  // SUMATORIO DE ARRAY --> Ejercicio 1
  function sumatorio(numero) {
    sumaTotal += numero;

    let arrayNumeros = new Array(5);
    let numeroUsuario;
    let contador = 0;

    let sumaTotal = 0;

    do {
      numeroUsuario = parseInt(
        prompt(`Introduce un numero para la posicion: ${contador + 1}`)
      );
      if (!isNaN(numeroUsuario)) {
        arrayNumeros[contador] = numeroUsuario;
        contador++;
      }
    } while (contador < arrayNumeros.length);

    arrayNumeros.forEach(sumatorio);
  }

  console.log(sumaTotal);
}

/**
 * Ejercicio 2: Crea una función que encuentre el número
 * mayor en un array de números.
 * - Define un array de 5 elementos.
 * - Inicialízalo en el propio código con los valores que desees
 * - Saca por consola el número mayor
 */
function ejercicio2() {
  // NUMERO MAYOR --> Ejercicio 2
  function numeroMayor2(numero) {
    if (numeroMayor < numero) {
      numeroMayor = numero;
    }
  }

  let arrayNumeros = new Array(987, 12, 76, 100000, 9);
  let numeroMayor = arrayNumeros[0];

  arrayNumeros.forEach(numeroMayor2);
  console.log(`Èl numero mayor dentro del array es: ${numeroMayor}`);
}

/**
 * Ejercicio 3: Escribe una función que cuente cuántas veces aparece un número específico
 * dentro de un array.
 * - Define un array del número de elementos que quieras.
 * - Inicialízalo en el propio código con los valores que desees.
 * - Escribe una función contarElementos que tome el array y un número y devuelva por
 * consola cuántas veces aparece ese número en el array
 */
function ejercicio3() {
  // CONTADOR DE VECES --> Ejercicio 3
  function contadorNumero(numeroArray) {
    if (numeroArray == numeroBuscar) {
      contador++;
    }
  }

  let arrayNumeros = new Array(987, 12, 76, 400, 9, 5, 100, 7, 12, 2, 12, 987);
  let contador = 0;
  let numeroBuscar = 12;
  arrayNumeros.forEach(contadorNumero);

  let resultado =
    contador > 0
      ? `El numero ${numeroBuscar} se encuentra: ${contador} veces`
      : "El numero no se encuentra dentro del array";

  console.log(resultado);
}

/**
 * Ejercicio 4: Escribe una función que verifique si todos los elementos de un array son
 * números pares.
 * - Define un array del número de elementos que quieras.
 * - Inicialízalo en el propio código con los valores que desees.
 * - Escribe una función todosPares que reciba un array y devuelva true si todos sus
 * elementos son pares, y false si no lo son. Muéstralo por consola.
 */
function ejercicio4() {
  // VERIFICAR TODOS LOS NUMEROS PARES --> Ejercicio 4
  function todosPares(numero) {
    return numero % 2 == 0 ? true : false;
  }

  let arrayNumeros = new Array(984, 12, 76, 100000, 6);

  let resultado = arrayNumeros.every(todosPares)
    ? "Todos los numeros son pares"
    : "No todos los numeros son pares";
  console.log(resultado);
}

/**
 * Ejercicio 5: Diseña un script que vaya pidiendo números y guardándolos en un array. Una
 * vez lleno mostrará el array y deberá decir cuántos números son pares y cuantos son impares.
 * La entrada de datos termina cuando el usuario teclea 0 o un valor no numérico.
 */
function ejercicio5() {
  let arrayNumeros = new Array();
  let numeroUsuario;
  let contador = 0;

  do {
    numeroUsuario = parseInt(
      prompt(`Introduce un numero para la posicion: ${contador + 1}`)
    );

    if (!isNaN(numeroUsuario)) {
      arrayNumeros[contador] = numeroUsuario;
      contador++;
    } else {
      numeroUsuario = 0;
    }
  } while (numeroUsuario != 0);

  let contadorPar = 0;
  let contadorImpar = 0;

  function parEImpar(numero) {
    if (numero % 2 == 0) {
      contadorPar++;
    } else {
      contadorImpar++;
    }
  }

  arrayNumeros.forEach(parEImpar);
  console.log(arrayNumeros);

  console.log(
    `El array tiene:
    Numeros pares: ${contadorPar}
    Numeros impares: ${contadorImpar}`
  );
}

/**
 * Ejercicio 6: Escribe una función que determina si la letra que se le pasa como argumento se
 * encuentra contenida dentro de un array de letras que se le pasa como segundo argumento.
 */
function ejercicio6() {
  function encontrarCaracter(letra) {
    return letra == caracter;
  }

  let caracter = "y";
  let arrayLetras = ["e", "y", "w", "t"];

  let esLetra = arrayLetras.some(encontrarCaracter);
  let resultado = esLetra
    ? `La letra "${caracter}" se encuentra dentro del array`
    : `La letra "${caracter}" no se encuentra dentro del array`;

  console.log(resultado);
}

/**
 * Ejercicio 7: Escribe una función “listar” que reciba como argumento un array y que devuelva
 * una cadena de caracteres formada por los elementos del array separados por un guión (-).
 */
function ejercicio7() {
  let miArray = ["rojo", "verde", "azul"];
  let cadena = miArray.join(" - ");
  console.log(cadena);
}
