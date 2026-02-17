window.onload = function () {
  let section = document.querySelector("section");
  let parrafo = document.querySelector("p");
  let enlace = document.querySelector("a");

  section.addEventListener("click", function () {
    document.body.style.backgroundColor = "red";
  });

  parrafo.addEventListener("click", function () {
    console.log("Has hecho clic en el párrafo");
  });

  enlace.addEventListener("click", function (evento) {
    let confirmar = confirm("QUieres seguir?");
    if (confirmar) {
      enlace.href = "https://instituto.medac.es";
      // evento.preventDefault();
    }
    evento.stopPropagation();
  });
};
