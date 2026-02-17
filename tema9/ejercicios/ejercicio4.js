window.onload = function () {
  let div = document.querySelector("div");

  document.addEventListener("mousedown", function (evento) {
    let arrayColores = [
      "steelblue",
      "tomato",
      "seagreen",
      "goldenrod",
      "slateblue",
    ];

    let indiceColor;
    function buscarIndice(color, posicion) {
      let estilos = window.getComputedStyle(div);
      if (estilos.getPropertyValue("background-color") == color) {
        indiceColor = posicion;
      }
    }

    if (evento.shiftKey && evento.ctrlKey && evento.button == "0") {
      // Mostrar mensaje especial
      div.textContent = "Modo especial activado";
    } else if (evento.ctrlKey && evento.button == "0") {
      //  Disminuir cuadro
      div.style.width = "30px";
      div.style.setProperty("height", "30");
    } else if (evento.shiftKey && evento.button == "0") {
      div.style.width = "80px";
      div.style.setProperty("height", "80");
    } else if (evento.button == "2") {
      div.style.display = "none";
    } else if (evento.button == "0") {
      // Cambiar color
      // Que el elemento vuelva aparecer
      div.style.display = "block";
      div.textContent = "";

      arrayColores.forEach(buscarIndice);

      console.log(div.style.backgroundColor);

      div.style.backgroundColor =
        indiceColor == arrayColores.length - 1
          ? arrayColores[0]
          : arrayColores[indiceColor + 1];
    }
  });

  // Tiene que ser aqui para parar el menu del click derecho, si lo hago en click derecho no funciona
  document.addEventListener("contextmenu", function (evento) {
    evento.preventDefault();
  });
};
