window.onload = function () {
  let div = document.querySelector("div");

  document.addEventListener("keydown", function (evento) {
    div.textContent = evento.key;
  });
};
