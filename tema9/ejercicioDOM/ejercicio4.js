window.onload = function () {
  let span = document.querySelector("span");

  let contador = 0;
  document.addEventListener("keydown", function (evento) {
    if (evento.key == "ArrowUp") {
      if (contador < 120) {
        contador++;
        span.textContent = contador;
      }
    } else if (evento.key == "ArrowDown") {
      if (contador > 0) {
        contador--;
        span.textContent = contador;
      }
    }
  });
};
