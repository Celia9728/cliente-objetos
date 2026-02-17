window.onload = function () {
  document.addEventListener("keydown", function (evento) {
    console.log(evento.key);
    if (evento.key == "F7") {
        evento.preventDefault();
    }
  });
};
