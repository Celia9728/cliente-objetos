window.onload = function () {
  let titulo = document.querySelector("h1");

  /*titulo.onclick = function () {
    console.log("Primera funcion");
  };

  titulo.onclick = function () {
    console.log("Segunda funcion");
  };*/

  /*titulo.onclick = function () {
    
  }*/

  // Nueva forma
  // PRIMERO
  titulo.addEventListener("click", mostrar);
  function mostrar() {
    console.log(titulo.textContent);
  }

  // SEGUNDO
  titulo.addEventListener("click", function () {
    console.log("Primera función");
  });
  titulo.addEventListener("click", function () {
    console.log("Segunda función");
  });
};
