window.onload = function () {
  // Quiero cambiar el texto de donde se haya hecho click

  /**
   * Con el this apuntas al elemento que ha ejecutado el evento.
   * De esa manera, puedes utilizar una misma funcion para varios elemento HTML
   * sin necesidad de utilizar id o algun selector
   * */
  function cambiarTexto(parrafo) {
    parrafo.textContent = "Hola Mundo";
  }

  // Ejemplo
  function cambiarColor(boton) {
    let body = document.querySelector("body");
    body.style.backgroundColor = boton.value;
  }

  window.cambiarTexto = cambiarTexto;
  window.cambiarColor = cambiarColor;
};
