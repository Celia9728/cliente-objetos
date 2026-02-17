window.onload = function () {
  let enlace = document.querySelector("a");

  /*enlace.addEventListener("click", function (evento) {
    let respuesta = confirm("¿Realmente quieres abandonar la página?");
    if (!respuesta) {
      evento.preventDefault();
    }
  });*/

  let div = document.querySelector("div");
  let boton = document.querySelector("button");

  div.addEventListener("click", function () {
    document.body.style.backgroundColor = "red";
  });

  boton.addEventListener("click", function (evento) {
    document.body.style.backgroundColor = "green";

    evento.stopPropagation();
  });
};
