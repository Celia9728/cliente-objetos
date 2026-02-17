// Entrada/Salida y operadores aritméticos

/**
 * Ejercicio 1: A través de un prompt, pide el nombre al usuario y salúdalo con un alert de la
 * siguiente forma: “Bienvenid@ a mi página XXXXXX” (siendo XXXXXX el nombre que ha
 * introducido el usuario).
 */
function ejercicio1() {
  let usuario = prompt("Introduce tu nombre.");
  alert(`Bienvenido a mi página ${usuario}`);
}

/**
 * Ejercicio 2: Pedir dos valores numéricos con prompt y mostrar su suma, resta, multiplicación,
 * división y resto.
 */
function ejercicio2() {
  let n1 = Number(prompt("Introduce el primer numero"));
  let n2 = Number(prompt("Introduce el segundo numero"));

  let suma = n1 + n2;
  let resta = n1 - n2;
  let mult = n1 * n2;
  let div = n2 == 0 ? "No se puede dividir entre 0" : n1 / n2; // Los ternarios no tienen que ser el mismo tipo el resultado
  let resto = n2 == 0 ? "No se puede dividir entre 0" : n1 % n2;

  alert(`Suma de ${n1} y ${n2}: ${suma}`);
  alert(`Resta de ${n1} y ${n2}: ${resta}`);
  alert(`Multiplicacion de ${n1} y ${n2}: ${mult}`);
  alert(`division de ${n1} y ${n2}: ${div}`);
  alert(`Resto de ${n1} y ${n2}: ${resto}`);
}

/**
 * Ejercicio 3: Escribe un programa que calcule el coste total de un viaje,
 * incluyendo los gastos de alojamiento, alimentación y entretenimiento.
 * - Solicita al usuario que ingrese los gastos estimados para cada categoría.
 * - Calcula el coste total sumando todos los gastos.
 * - Muestra el coste total al usuario.
 */

function ejercicio3() {
  let alojamiento = Number(
    prompt("Introduce el precio estimado del alojamiento")
  );
  let alimentacion = Number(
    prompt("Introduce el precio estimado del alimentacion")
  );
  let entretenimiento = Number(
    prompt("Introduce el precio estimado del entretenimiento")
  );

  total = alojamiento + alimentacion + entretenimiento;
  alert(`El precio total es ${total}`);
}

/**
 * Ejercicio 4: Crea un programa que calcule el precio final de un producto después de
 * aplicarle un descuento.
 * - Solicita al usuario que inserte el precio original del producto.
 * - Solicita al usuario que inserte el porcentaje de descuento a aplicar (por ejemplo, 10
 * para un descuento del 10%).
 * - Muestra el precio final al usuario.
 * - Nota: Investiga como se podría redondear el precio final a dos decimales.
 */
function ejercicio4() {
  let precio = Number(prompt("Introduce el precio"));
  let descuento = Number(prompt("Introduce el porcentaje del descuento"));
  let precioTotal = precio - (descuento / 100) * precio;
  let precioRedondeado = precioTotal.toFixed(2);

  alert(`El precio final del producto es: ${precioRedondeado}`);
}
