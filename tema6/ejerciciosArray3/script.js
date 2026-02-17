/**
 * Ejercicio 8: Crea una función que reciba un array de valores enteros (positivos y negativos), y
 * devuelva otro array con la suma parcial de cada elemento del array que se pasa como parámetro.
 * Define el array y sus valores en código.
 */
function ejercicio8() {
  function sumaParcial(numero) {
    suma += numero;
    return suma;
  }

  //   arrayNumeros = [-5, 3, 7, -3, 1, - 5];
  arrayNumeros = [1, 2, 3, 4, 5, 6];
  let suma = 0;

  let arraySuma = arrayNumeros.map(sumaParcial);
  let cadenaOriginal = arrayNumeros.join(",");
  let cadenaModificada = arraySuma.join(",");

  let resultado = `Para el array [${cadenaOriginal}], el array resultante será [${cadenaModificada}]`;
  console.log(resultado);
}

/**
 * Ejercicio 9: Crea una función llamada countBy la cual recibirá dos números enteros positivos:
 * X e Y. Esta función debe devolver lo siguiente:
 * - Si alguno de los números es negativo devolverá un array vacío.
 * - Si no, devolverá un array con los Y primeros múltiplos de X empezando por el
 * 1 (incluido)
 */
function ejercicio9() {
  function countBy(x, y) {
    let arrayNumeros = [];
    if (x < 0 || y < 0) {
      return arrayNumeros;
    }

    for (let i = 1; i <= y; i++) {
      let multiplo = i * x;
      arrayNumeros.push(multiplo);
    }
    return arrayNumeros;
  }

  let arrayFinal = countBy(3, 5);
  console.log(arrayFinal);
}

/**
 * Ejercicio 10: Escribe una función “listar” que reciba como argumento un array y que devuelva
 * una cadena de caracteres formada por los elementos del array separados por un guión (-).
 * Puedes usar métodos para arrays.
 */
function ejercicio10() {
  miArray = ["rojo", "verde", "azul"];

  function listar(miArray) {
    return miArray.join("-");
  }
  let cadena = listar(miArray);
  console.log(cadena);
}

/**
 * Ejercicio 11: Pide al usuario que escriba una frase
 * Ejemplo: frase = "JavaScript es un lenguaje versátil y poderoso" - - - -
 * - Conviértela en un array de cadenas
 * - Luego, invierte el orden de las palabras y agrega una nueva palabra al principio del
 * array.
 * - Finalmente, vuelve a convertir el array en una cadena, separando las palabras con
 * comas.
 * - Muestra la cadena resultante.
 */
function ejercicio11() {
  //Pedir al usuario
  let frase = prompt("Introduce una frase");

  let arrayFrase = frase.split(" ");
  arrayFrase.reverse();
  arrayFrase.unshift("Hola");
  let cadenaFinal = arrayFrase.join(" ");
  console.log(cadenaFinal);
}

/**
 * Ejercicio 12: Escriba una función que reciba dos arrays y devuelva un nuevo array con
 * los elementos que solo aparecen una vez en total (ya sea en el primer o en el segundo
 * array). El orden debe ser: primero los que están en el primer array y luego los que están
 * en el segundo.
 */
function ejercicio12() {
  let array1 = [2, 5, 5, 8];
  let array2 = [2, 3, 5, 7];
  let arrayFinal = [];

  function elementosNoComun(array1, array2) {
    let arrayComun = array1.concat(array2);
    let contador = 0;

    for (let i = 0; i < arrayComun.length; i++) {
      contador = 0;
      for (let j = 0; j < arrayComun.length; j++) {
        if (arrayComun[i] == arrayComun[j]) {
          contador++;
        }
      }
      if (contador == 1) {
        arrayFinal.push(arrayComun[i]);
      }
    }
  }
  elementosNoComun(array1, array2);
  console.log(arrayFinal);
}

/**
 * Ejercicio 13: Dado un array de números enteros que representa una lista de puntuaciones en
 * un juego (genéralo por código), realiza las siguientes operaciones:
 * 1. Elimina las tres puntuaciones más bajas del array.
 * 2. Inserta tres nuevas puntuaciones proporcionadas por el usuario en las posiciones 2, 4
 * y 6 del array.
 * 3. Después de las inserciones, elimina una cantidad de elementos indicada por el
 * usuario, comenzando desde una posición que el usuario elija.
 * Ve mostrando los arrays resultantes en cada punto
 */
function ejercicio13() {
  let arrayNumeros = [56, 74, 23, 89, 95, 12, 67, 88, 45, 33, 76];
  let numPequenio = 0;
  let posicionPequenio = 0;
  function numeroPequenio(array) {
    numPequenio = array[0];
    posicionPequenio = 0;
    for (let i = 0; i < array.length; i++) {
      if (numPequenio > array[i]) {
        numPequenio = array[i];
        posicionPequenio = i;
      }
    }
  }

  numeroPequenio(arrayNumeros);
  arrayNumeros.splice(posicionPequenio, 1);
  console.log(arrayNumeros);
  numeroPequenio(arrayNumeros);
  arrayNumeros.splice(posicionPequenio, 1);
  console.log(arrayNumeros);
  numeroPequenio(arrayNumeros);
  arrayNumeros.splice(posicionPequenio, 1);
  console.log(arrayNumeros);

  // Añadir elementos
  let numero1 = prompt("Introduce el numero para la posicion 2");
  arrayNumeros.splice(2, 0, numero1);

  let numero2 = prompt("Introduce el numero para la posicion 4");
  arrayNumeros.splice(4, 0, numero2);

  let numero3 = prompt("Introduce el numero para la posicion 6");
  arrayNumeros.splice(6, 0, numero3);

  console.log(arrayNumeros);

  // Eliminar
  let borrarCantidad = prompt(
    "Elige la cantidad de elementos que quieres borrar"
  );
  let borrarPosicion = prompt("Elige a partir de que posicion quieres borrar");

  arrayNumeros.splice(borrarPosicion, borrarCantidad);
  console.log(arrayNumeros);
}

/**
 * Ejercicio 14: Define un array con los siguientes colores: red, yellow, green, white, blue, brown,
 * pink y black. A continuación, crea un generador aleatorio de banderas:
 * 1. Se pide el número de franjas que va a tener la bandera (entre 1 y 5).
 * 2. El programa obtiene de forma aleatoria 5 colores del array.
 * 3. Usando document.write, crea una tabla de una fila y tantas columnas como colores tenga la
 * bandera generada. Usa el atributo style para rellenar el fondo de cada celda del color adecuado.
 * Se debe crear tres botones que llamarán al hacer click sobre ellos a 3 funciones diferentes
 */
function ejercicio14() {
  const colores = [
    "red",
    "yellow",
    "green",
    "white",
    "blue",
    "brown",
    "pink",
    "black",
  ];

  let numeroFranjas = 0;
  do {
    numeroFranjas = parseInt(
      prompt(
        "Introduce el numero de franjas que va a tener la bandera entre 1 y 5"
      )
    );
  } while (numeroFranjas < 1 || numeroFranjas > 5 || isNaN(numeroFranjas));

  const coloresConRepeticion = [];
  // const sinRepetidos = Array.from(new Set(coloresConRepeticion.map(x => Number(x))));

  console.log(coloresConRepeticion);

  // a) generarBanderasConRepeticion (): En el paso 2 se pueden repetir colores en la bandera.

  // Meter de forma aleatoria los 5 colores en el array de coloresPosibles, la longitud sera del tamaño que diga el usuario
  for (let i = 0; i < 5; i++) {
    let posicionFranja = random(0, colores.length - 1);

    coloresConRepeticion.push(colores[posicionFranja]);
  }

  document.write(
    `<style>table, td{
    border: 1px solid black;text-align: center;
    } </style>`
  );
  document.write(`
    <table>
    <caption>Bandera CON repeticion</caption>
    <tbody>
    <tr>`);

  for (let i = 0; i < numeroFranjas; i++) {
    let color =
      coloresConRepeticion[random(0, coloresConRepeticion.length - 1)];
    document.write(
      `<td style="background-color:${color};width:100px; height:100px";></td>`
    );
  }
  document.write(`
    </tr>
    </tbody>
    </table>`);

  // b) geneararBanderasSinRepeticion(): en el paso 2 NO se pueden repetir colores en la bandera.

  // Rellenar el array pero que no haya ningun color repetido
  let coloresSinRepeticion = [];
  for (let i = 0; i < 5; i++) {
    let posicionFranja = 0;
    let color = "";

    // Rellenar el array de 5 colores sin repetirse
    do {
      posicionFranja = random(0, colores.length - 1);
      color = colores[posicionFranja];
    } while (coloresSinRepeticion.some((c) => c == color));
    coloresSinRepeticion.push(colores[posicionFranja]);
  }

  console.log(coloresSinRepeticion);

  document.write(
    `<style>table, td{
    border: 1px solid black;text-align: center;
    } </style>`
  );
  document.write(`
    <table>
    <caption>Bandera SIN repeticion</caption>
    <tbody>
    <tr>`);

  let arrayBandera = [];
  let posicionAceptado = 0;
  let colorAceptado = "";
  for (let i = 0; i < numeroFranjas; i++) {
    do {
      posicionAceptado = random(0, coloresSinRepeticion.length - 1); // numero
      colorAceptado = coloresSinRepeticion[posicionAceptado]; // color
    } while (arrayBandera.some((c) => c === colorAceptado));
    arrayBandera.push(colorAceptado);

    document.write(
      `<td style="background-color:${colorAceptado};width:100px; height:100px"></td>`
    );
  }
  document.write(`
    </tr>
    </tbody>
    </table>`);

  /**
   * c) generarBanderasSinRepeticionConsecutiva: En el paso 2 se pueden repetir colores mientras
   * no sean consecutivos (es decir, no puede haber dos franjas juntas con el mismo color)
   */
  let coloresSinRepeConsecutivas = [];
  
  // let coloresSinRepeConsecutivas2 = Array.from({ length: 5 }, () => {
  //   let posicionFranja = random(0, colores.length - 1);
  //   return colores[posicionFranja];
  // });
  // console.log({ coloresSinRepeConsecutivas2 });

  // Meter de forma aleatoria los 5 colores en el array de coloresPosibles, la longitud sera del tamaño que diga el usuario
  for (let i = 0; i < 5; i++) {
    let posicionFranja = random(0, colores.length - 1);

    coloresSinRepeConsecutivas.push(colores[posicionFranja]);
  }

  document.write(
    `<style>table, td{
    border: 1px solid black;text-align: center;
    } </style>`
  );
  document.write(`
    <table>
    <caption>Bandera SIN repeticion CONSECUTIVAS</caption>
    <tbody>
    <tr>`);

  // let arrayBanderaSinRepeConsecutiva = [];
  let colorAnterior = "";
  let color = "";
  for (let i = 0; i < numeroFranjas; i++) {
    do {
      color =
        coloresSinRepeConsecutivas[
          random(0, coloresSinRepeConsecutivas.length - 1)
        ];
    } while (color == colorAnterior);
    colorAnterior = color;
    document.write(
      `<td style="background-color:${color};width:100px; height:100px";></td>`
    );
  }
  document.write(`
    </tr>
    </tbody>
    </table>`);

  console.log(coloresSinRepeConsecutivas);
}

/**
 * Ejercicio 15: Dado un array de números definido en código, contar cuántos de esos números
 * son pares.
 * Ejemplo, para el array [3, 8, 12, 5, 7, 10] la salida esperada será:
 * Cantidad de números pares: 3
 */
function ejercicio15() {
  let contador = 0;
  let array = [3, 8, 12, 5, 7, 10];
  function esPar(numero) {
    if (numero % 2 == 0) {
      contador++;
    }
  }
  array.forEach(esPar);
  console.log(`Cantidad de numeros pares: ${contador}`);
}

/**
 * Ejercicio 16: Dado un array de palabras que definas en código, crear otro array con la longitud
 * de cada palabra.
 * Ejemplo, para el array ["coche", "avión", "tren", "bicicleta"] la salida esperada será:
 * Longitudes: 5, 5, 4, 9
 */
function ejercicio16() {
  let array = ["coche", "avión", "tren", "bicicleta"];

  function longitudValores(palabra) {
    return palabra.length;
  }

  let arrayLongitud = array.map(longitudValores);

  console.log(arrayLongitud);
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
