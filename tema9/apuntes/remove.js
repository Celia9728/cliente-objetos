window.onload = function () {
  let parrafo = document.querySelector("p");

  function mostrarMensaje() {
    console.log("Me han hecho click");
    parrafo.removeEventListener("click", mostrarMensaje);
  }

  parrafo.addEventListener("click", mostrarMensaje);

};
