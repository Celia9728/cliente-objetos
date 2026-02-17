window.onload = function () {
  console.log(window.innerWidth);
  console.log(window.innerHeight);

  let div = document.querySelector("div");
  let estilos = window.getComputedStyle(div);

  div.style.setProperty(
    "top",
    random(0, window.innerHeight - div.offsetHeight) + "px"
  );
  div.style.setProperty(
    "left",
    random(0, window.innerWidth - div.offsetWidth) + "px"
  );

  document.addEventListener("keydown", function (evento) {
    const movimiento = 20;

    let posicionLeft = parseInt(estilos.getPropertyValue("left"));
    let posicionTop = parseInt(estilos.getPropertyValue("top"));

    if (evento.key == "ArrowUp") {
      // arriba
      div.style.setProperty("top", posicionTop - movimiento + "px");
    } else if (evento.key == "ArrowDow") {
      // abajo
      // div.style.bottom = posicionTop + movimiento + "px";
      div.style.setProperty("bottom",posicionTop + movimiento + "px" );
    } else if (evento.key == "ArrowLeft") {
      // izquierda
      div.style.left = posicionLeft - movimiento + "px";
    } else if (evento.key == "ArrowRight") {
      // derecha
      div.style.right = posicionLeft + movimiento + "px";
    }
  });
};

/**
 * Funcion random entre un numero y otro
 */
function random(valorInicial, valorFinal) {
  // valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1));

  return (
    valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1))
  );
}
