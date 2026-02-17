window.onload = function () {
  let formulario = document.querySelector("form");
  let usuario = document.getElementById("usuario");

  formulario.onsubmit = function (evento) {
    // EL parametro es el propio onsubmit

    // Validación antes del envío
    // No haya campos vacios
    if (usuario.value == "") { // usuario.value.lenght == 0
      // Campo vacio
      evento.preventDefault(); // Parar el onsumbit
      alert("Campo vacio");
    }
  };
};
