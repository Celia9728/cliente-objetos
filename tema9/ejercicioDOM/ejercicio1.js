window.onload = function () {
  let divs = document.querySelectorAll("div");

  document.addEventListener("mousemove", function (evento) {
    let posicionX = evento.clientX;
    let posicionY = evento.clientY;

    divs[0].textContent = `Posicion x: ${posicionX}, posicion y: ${posicionY}`;
  });

  document.addEventListener("mousedown", function (evento) {
    let boton = "";

    if (evento.button == 0) {
      boton = "Izquierdo";
    } else if (evento.button == 1) {
      boton = "Central";
    } else if (evento.button == 2) {
      boton = "Derecho";
    }

    divs[1].textContent = `EL boton del raton pulsado es: ${boton}`;
  });

  document.addEventListener("contextmenu", function (evento) {
    evento.preventDefault();
  });
};
