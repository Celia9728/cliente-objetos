window.onload = function () {
  // Referenciar el boton
  let boton = document.getElementById("boton");
  boton.onclick = hacerAlgo;
  function hacerAlgo() {
    console.log("Haciendo");
  }

  let parrafos = document.querySelectorAll("p");

  /* function resaltar() {
    parrafo.style.color = "red";
    parrafo.style.fontWeight = "bold";
  }

  function restaurar() {
    parrafo.style.color = "black";
    parrafo.style.fontWeight = "normal";
  }*/

  /*parrafo.onmousemove = function () {
    parrafo.style.color = "red";
    parrafo.style.fontWeight = "bold";
  };

  parrafo.onmouseleave = function () {
    parrafo.style.color = "black";
    parrafo.style.fontWeight = "normal";
  };*/

  // Apuntar al parrafo
  // Manejadores de eventos
  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].onmousemove = function () {
      parrafos[i].style.color = "red";
      parrafos[i].style.fontWeight = "bold";
    };

    parrafos[i].onmouseleave = function () {
      this.style.color = "black";
      this.style.fontWeight = "normal";
    };
  }

  // Otro ejemplo
  let lista = document.querySelectorAll("ul > li");

  for (let i = 0; i < lista.length; i++) {
    lista[i].onclick = function () {
      this.style.backgroundColor = "lightblue";
    };
  }

  let celdas = document.querySelectorAll("td");

  for (let i = 0; i < celdas.length; i++) {
    celdas[i].ondblclick = function () {
      if (this.style.backgroundColor == "yellow") {
        this.style.backgroundColor = "white";
      } else {
        this.style.backgroundColor = "yellow";
      }

      if (this.style.fontStyle == "italic") {
        this.style.fontStyle = "normal";
      } else {
        this.style.fontStyle = "italic";
      }
    };
  }



};
