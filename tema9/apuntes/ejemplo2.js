window.onload = function () {
  let formulario = document.querySelector("form");

  /*  formulario.addEventListener("submit", enviarFormulario)

    function enviarFormulario(evento) {
        let input = document.querySelector("input");
        if (input.value.length == 0) {
            evento.preventDefault();
        }
    }*/

  formulario.addEventListener("submit", function (evento) {
    let input = document.querySelector("input");
    if (input.value.length == 0) {
      evento.preventDefault();
    }
  });
};
