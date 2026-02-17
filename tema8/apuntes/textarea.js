window.onload = function () {
  let textarea = document.querySelector("#comentario");

  // Usando los metodos anteriores a DOM
  let textarea2 = document.forms[0].elements["comentario"];

  // Manejador de eventos para el textarea
  textarea.oninput = function () {
    // Caracteres
    let contador = this.value.length;
    let parrafo = document.querySelector("p");

    parrafo.textContent = `Caracteres: ${contador}`;
  };
};
