window.onload = function () {
  /**
   * Ejercicio 2: Crea un formulario con varios checkbox (pej, aficiones), un textarea y un botón.
   * Implementa un programa que, tras pulsar el botón se muestre dentro del textarea todas las
   * opciones marcadas. Cada vez que pulsamos se limpia el textarea para mostrar solo las opciones
   * seleccionadas en ese momento
   *
   * b) Mejora el apartado anterior quitando el botón. Ahora cada vez que se marque/desmarque un
   * checkbox, se añadirá al contenido del textarea.
   */
  let boton = document.querySelector("#btn");
  let checkbox = document.getElementsByName("aficiones");
  let textarea = document.getElementsByName("texto");

  boton.onclick = function () {
    let texto = ""; 
    // Semaforo!!!!!!

    for (let i = 0; i < checkbox.length; i++) {
      if (checkbox[i].checked && i == checkbox.length - 1) {
        texto += checkbox[i].textContent;
      } else {
        texto += checkbox[i].value + ",";
      }
    }
    textarea[0].value = texto;
  };


  let formulario = document.forms[0];
  let elementos = formulario.elements;

  // [botanica, odiar_php, amar JS, textarea];

  console.log(elementos[1].value); // por posicion
  console.log(elementos["hola"].textContent); // por name
  console.log(elementos["btn"].textContent); // por id

};
