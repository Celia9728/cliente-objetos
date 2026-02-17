window.onload = function () {
  let div = document.querySelector("div");
  let parrafo = document.querySelector("p");
  let boton = document.querySelector("button");

  div.addEventListener(
    "click",
    function () {
      console.log("click en el div");
    },
    true
  );

  parrafo.addEventListener(
    "click",
    function () {
      console.log("click en el parrafo");
    },
    true
  );

  boton.addEventListener(
    "click",
    function () {
      console.log("click en el boton");
    },
    true
  ); // El parametro true es para que se ejecute alreves, (div, parrafo, boton)
};
