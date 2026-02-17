window.onload = function () {
  let botonCambiarColor = document.querySelector("#cambiar");
  let botonDesactivar = document.querySelector("#desactivar");
  let botonActivar = document.querySelector("#activar");
  let contador = 0;

  function cambiarColor() {
    const colores = ["red", "blue", "yellow"];
    botonCambiarColor.style.backgroundColor = colores[contador];
    contador++;
    if (contador == colores.length) {
      contador = 0;
    }
  }

  botonCambiarColor.addEventListener("click", cambiarColor);

  botonDesactivar.addEventListener("click", function () {
    botonCambiarColor.removeEventListener("click", cambiarColor);
    botonCambiarColor.textContent = "Ya no cambio mas";
  });

  botonActivar.addEventListener("click", function () {
    botonCambiarColor.addEventListener("click", cambiarColor);
    botonCambiarColor.textContent = "Ya vuelvo a cambiar";
  });
};
