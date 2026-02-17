// ARRAY BIDIMENCIONALES - MATRICES
// Definicion de array bidimensionales
// Almacenar 3 ciudades, cada una de ellas con 3 temperaturas
// 12,10,11
// 5,0,2
// 10,8,10

let tempCiudad1 = [12, 10, 11, 4, 6];
let tempCiudad2 = [5, 0, 2];
let tempCiudad3 = [10, 8, 10];

let tempCiudades = [tempCiudad1, tempCiudad2, tempCiudad3];
console.log(tempCiudades);

// Otra forma de definir
let tempCiudades2 = [
  [12, 10, 11],
  [5, 0, 2],
  [10, 8, 10],
];
console.log(tempCiudades2);

// Acceder a fila
console.log("Acceso a fila 0: " + tempCiudades[0]);
console.log("Acceso a fila 2: " + tempCiudades[2]);

// Acceder a elementos temperaturas
console.log(tempCiudades[1][0]); // 5
console.log(tempCiudades[2][1]); // 8

//Recorrer la matriz, un bucle for anidado

// Bucle para recorrer las filas
for (let i = 0; i < tempCiudades.length; i++) {
  // Bucle para recorrer las columnas
  for (let j = 0; j < tempCiudades[i].length; j++) {
    console.log(`Fila: ${i} Columna: ${j} - ${tempCiudades[i][j]}`);
  }
}

/// Construir matriz a demanda ///
// Creamos una matriz M x M y la rellenamos de diferentes maneras

let M = parseInt(prompt("Introduce la dimensión de la matriz"));

let matriz = [];

// Creamos las filas
for (let i = 0; i < M; i++) {
  matriz[i] = [];
  for (let j = 0; j < M; j++) {
    // Rellenar con 0
    // matriz[i][j] = 0;
    // rellenarlo con valores que le pides al usuario
    // matriz[i][j] = parseInt(prompt(`Introduce un numero (${i},${j})`));
    // Rellenamos con valores aleatorios entre 10 y 20
    matriz[i][j] = 10 + parseInt(Math.random() * (20 - 10 + 1));
  }
}

console.log(matriz);
