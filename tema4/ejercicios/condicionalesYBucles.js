/**
 * Ejercicio 5: Crea un programa que:
 *
 * -- Pida al usuario a través de prompts los datos de nombre, apellidos, salario
 * (número que puede tener decimales) y edad (número). Valida las entradas y
 * vuelve a pedirlas si es necesario.
 * -- Se debe escribir por consola el nombre, apellidos, edad y salario una vez
 * recalculado según lo siguiente:
 * --- Si el salario es mayor de 2000 euros, no cambiará.
 *
 * --- Si el salario es mayor de 2000 euros, no cambiará :
 * ---- Si además la edad es mayor de 45 años, se sube al salario un 3%.
 * ---- Si la edad es menor de 45 o igual, se sube al salario un 10%.
 *
 * --- Si el salario indicado es menor de 1000:
 * ---- Los menores de 30 años cobrarán exactamente 1100 euros.
 * ---- Si la edad es de 30 a 45 años, el salario sube un 3%.
 * ---- A los mayores de 45 años, sube un 15%.
 */
function ejercicio5() {
  let nombre;
  let apellido;
  let edad;
  let salario;
  let conversion;
  do {
    nombre = prompt("Introduce el nombre");
    conversion = parseInt(nombre);
  } while (nombre == "" || nombre == null || !isNaN(conversion)); // El !isNaN es para ver si te han metido un numero.

  do {
    apellido = prompt("Introduce el apellido");
  } while (apellido == "" || (apellido == null) | !isNaN(apellido));

  do {
    edad = parseInt(prompt("Introduce el edad"));
  } while (isNaN(edad));

  do {
    salario = parseInt(prompt("Introduce el salario"));
  } while (isNaN(salario));

  if (salario <= 2000 && salario >= 1000) {
    salario = edad > 45 ? salario + salario * 0.03 : salario + salario * 0.1;
  }

  if (salario < 1000) {
    if (edad < 30) {
      salario = 1100;
    }

    if (edad >= 30 && edad <= 45) {
      salario = salario + salario * 0.03;
    }

    if (edad > 45) {
      salario = salario + salario * 0.15;
    }
  }

  console.log(
    `Nombre: ${nombre}, Apellidos: ${apellido}, Edad: ${edad}, Salario: ${salario}`
  );
}

/**
 * Ejercicio 6: Crea un programa que convierta una temperatura de grados Celsius a grados
 * Fahrenheit o viceversa, según la elección del usuario.
 */
function ejercicio6() {
  let eleccion;
  let temperatura;

  do {
    eleccion = parseInt(
      prompt(
        "Elige 1 para convertir Celsius a Fahrenheit /n 2 para convertir de Fahrenheit a Celsius"
      )
    );
  } while (isNaN(eleccion));

  do {
    temperatura = parseFloat(prompt("Introduce la temperatura"));
  } while (isNaN(temperatura));

  // ((celcius * 9) / 5) +32
  // (farenjai - 32) * 5 / 9

  let resultado;
  let cadena;

  switch (eleccion) {
    case 1:
      resultado = (temperatura * 9) / 5 + 32;
      cadena = `${temperatura} grados Celsius equivalen a ${resultado} grados Fahrenheit`;
      break;
    case 2:
      resultado = ((temperatura - 32) * 5) / 9;
      cadena = `${temperatura} grados Fahrenheit equivalen a ${resultado} grados Celsius`;
      break;
  }
}
