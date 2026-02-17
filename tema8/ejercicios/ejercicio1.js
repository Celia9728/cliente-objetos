window.onload = function () {
  /**
   * Ejercicio 1: Crea un formulario con dos campos de texto.
   * El segundo campo de texto debe estar colocado en modo de solo
   * lectura.
   * Desarrolla un programa que, conforme se vaya escribiendo
   * en el primer campo, se va a ir copiando ese contenido en
   * el segundo campo. Usa el evento oninput.
   */
  // Traer el formulario
  let formulario = document.forms[0];
  let campo1 = formulario.elements[0];
  let campo2 = formulario.elements[1];

  campo1.oninput = function () {
    campo2.value = campo1.value;
  };
};
