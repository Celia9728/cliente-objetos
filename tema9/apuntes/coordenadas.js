window.onload = function () {
  let circulo = document.querySelector(".circulo");

  document.addEventListener("mousemove", function (e) {
    console.log(`x: ${e.clientX}, y: ${e.clientY}`);

    circulo.style.left = e.clientX + "px";
    circulo.style.top = e.clientY + "px";

    let posX = e.clientX;
    let posY = e.clientY;

    let div = document.querySelector(".coordenadas");
    div.textContent = `Coordenadas: (${posX}), (${posY})`;

    let parrafo = document.querySelector(".parrafo");
    parrafo.style.left = e.clientX + "px";
    parrafo.style.top = e.clientY + "px";
  });
};
