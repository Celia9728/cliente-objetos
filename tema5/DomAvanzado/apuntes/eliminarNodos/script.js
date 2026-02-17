window.onload = function () {
  // Paso 1: Apuntar el nodo a eliminar
  let parrafo = document.querySelector("p");

  // Paso 2: APuntar la referencia al padre
  let padre = parrafo.parentNode;

  // Paso 3: Borrar el hijo desde el padre
  padre.removeChild(parrafo);

  function borrarTarea() {
    // Paso 1: Obtener la referencia del nodo a borrar
    let li = document.querySelectorAll("li");

    if (li.length != 0) {
      let ultimo = li[li.length - 1];

      // Paso 2: OBtener la referencia al padre
      let padre = ultimo.parentNode;

      // Paso 3: Eliminar el hijo desde el padre
      padre.removeChild(ultimo);
    }
  }

  window.borrarTarea = borrarTarea;

  function eliminarFila() {
    // Paso 1: Obtener la referencia al nodo a eliminar
    let fila = document.querySelector("tr + tr");

    // let filaV2 = document.querySelectorAll("tr");
    // let primeraFilaDatos = filaV2[1];

    if (fila != null) {
      //Paso 2: padre
      let padre = fila.parentNode;

      // Paso 3: borrar
      padre.removeChild(fila);
    }
  }
  window.eliminarFila = eliminarFila;

  function eliminarEntrada() {
    // Paso 1: Obtener la referencia al nodo a eliminar
    let inputs = document.querySelectorAll("input[type='text']");

    if (inputs != 0) {
      // Paso 2: Obtener el elemento
      let ultimo = inputs[inputs.length - 1];

      // Paso 3: Obetener la referencia del padre
      let padre = ultimo.parentNode;

      // Paso 4: Borrar
      padre.removeChild(ultimo);
    }
  }
  window.eliminarEntrada = eliminarEntrada;
};
