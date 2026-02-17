window.onload = function () {
  let formulario = document.forms[0];
  let usuario = formulario.elements["usuario"];
  let password = formulario.elements["password"];

  formulario.onsubmit = function (evento) {
    // Validación
    // Usuario minimo 6 caracteres
    if (usuario.value.length < 6) {
      // Error en el usuario
      evento.preventDefault();
      alert("Usuario incorrecto");
      //usuario.focus();
      password.value = ""; // Por temas de seguridad siempre borrar el value de la contraseña

      // Cambiamos la clase si hay error
      usuario.setAttribute("class", "error");
    } else {
      // El usuario es correcto y comprobar contraseña
      if (password.value.length < 8) {
        // Error en la password
        evento.preventDefault();
        alert("Password incorrecto");
        password.focus();
        password.value = "";

        // Cambiamos la clase si hay error
        password.setAttribute("class", "error");
      }
    }
  };

  // Manejador de eventos para los cuadro de texto
  usuario.oninput = function () {
    this.setAttribute("class", "normal");
  };

  password.oninput = function () {
    if (password.value.length >= 8) {
      this.setAttribute("class", "normal");
    }
  };
};
