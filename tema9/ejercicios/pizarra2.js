window.onload = function () {
  let div = document.querySelector("div");

  document.addEventListener("keydown", function (evento) {
    // Comprobar si está pulsado SHIFT + S
    if (evento.shiftKey && (evento.key == "s" || evento.key == "S")) {
      div.style.display = "block";
    }
  });

  document.addEventListener("keyup", function (evento) {
    div.style.display = "none";
  });
};
