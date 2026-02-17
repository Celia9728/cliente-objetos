window.onload = function () {
  let div = document.querySelector("div");

  div.addEventListener("mouseenter", function () {
    div.style.backgroundColor = "green";
  });

  div.addEventListener("mousedown", function (evento) {
    if (evento.button == 0) {
      div.style.backgroundColor = "red";
    } else if (evento.button == 2) {
      div.style.backgroundColor = "blue";
    }
  });

  div.addEventListener("mouseup", function () {
    div.style.backgroundColor = "white";
  });

  div.addEventListener("contextmenu", function (evento) {
    evento.preventDefault();
  });
};
