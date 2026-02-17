function pintarMatriz(matriz) {
  let cadena;

  for (let i = 0; i < matriz.length; i++) {
    cadena = "";
    for (let j = 0; j < matriz[i].length; j++) {
      if (matriz[i][j] < 10) {
        cadena += "0" + matriz[i][j] + " ";
      } else {
        cadena += matriz[i][j] + " ";
      }
    }
    console.log(cadena);
  }
}

/**
 * Ejercicio 17: Crea un script que pida al usuario un numero entero positivo N mayor a 2 y
 * menor que 5. Hay que controlar que el numero introducido sea correcto. Si no es así se volverá
 * a pedir.
 *
 * A continuación, debe crearse una matriz NxN rellena con los resultados de la tabla de
 * multiplicar de N (empezando en 1). Finalmente, muestra por consola la matriz “en forma de
 * matriz”
 */
function ejercicio17() {
  let n = 0;
  let matriz = [];
  let contador = 1;

  do {
    n = parseInt(prompt("Introduce el tamaño de la matriz"));
  } while (isNaN(n) || n <= 2 || n >= 5);

  for (let i = 0; i < n; i++) {
    matriz[i] = [];
    for (let j = 0; j < n; j++) {
      matriz[i][j] = contador * n;
      contador++;
    }
  }
  console.log(matriz);

  pintarMatriz(matriz);
}

/**
 * Ejercicio 18: Utiliza la matriz resultante del ejercicio anterior y calcula la suma de todos sus
 * elementos mostrando el resultado por consola
 */
function ejercicio18() {
  let n = 0;
  let matriz = [];
  let contador = 1;
  let suma = 0;

  do {
    n = parseInt(prompt("Introduce el tamaño de la matriz"));
  } while (isNaN(n) || n <= 2 || n >= 5);

  for (let i = 0; i < n; i++) {
    matriz[i] = [];
    for (let j = 0; j < n; j++) {
      matriz[i][j] = contador * n;
      contador++;
      suma += matriz[i][j];
    }
  }

  let media = suma / contador;
  console.log("La suma es:" + suma);
  console.log("La media es:" + media);
}

/**
 * Ejercicio 19: Define un array bidimensional de tamaño NxN y guárdalo en una variable
 * llamada Matriz. Este valor N será introducido por el usuario (mediante prompt) y deberá estar
 * comprendido entre 2 – 5 (incluidos).
 *
 * - Rellena la Matriz con valores aleatorios entre 1 y 20 y muéstrala por consola
 * - Crea un array de 2 dimensiones y añade en la fila 0 todos los elementos de la fila 0 de
 * matriz y en la fila 1 todos los elementos de fila 1 de matriz. Muestra el array
 * bidimensional por consola siguiendo las reglas del ejercicio 15. Nota: Usa bucles.
 */

function ejercicio19() {
  matriz = [];

  let valorN = 0;
  do {
    valorN = parseInt(prompt("Introduce un numero entre 2 y 5"));
  } while (valorN < 2 || valorN > 5 || isNaN(valorN));

  for (let i = 0; i < valorN; i++) {
    matriz[i] = [];
    for (let j = 0; j < valorN; j++) {
      matriz[i][j] = random(1, 20);
    }
  }
  pintarMatriz(matriz);

  matriz2 = [];
  for (let i = 0; i < 2; i++) {
    matriz2[i] = [];
    for (let j = 0; j < valorN; j++) {
      matriz2[i].push(matriz[i][j]);
    }
  }

  pintarMatriz(matriz2);
}

/**
 * Funcion random entre un numero y otro
 */
function random(valorInicial, valorFinal) {
  // valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1));

  return (
    valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1))
  );
}
