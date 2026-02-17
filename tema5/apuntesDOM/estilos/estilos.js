window.onload = function () {
  function cambiarEstilo() {
    // Apuntar al parrafo que queremos modificar
    let parrafo = document.querySelector("p");

    //Modificar estilo
    parrafo.style.color = "blue";
    parrafo.style.fontSize = "24px";
    parrafo.style.fontWeight = "bold";
    parrafo.style.setProperty("background-color", "yellow");

    // Añadir una propiedad nueva
    parrafo.style.setProperty("border-color", "orange");

    //Consultar una propiedad definida con el atributo style.
    // Solo sirve si el style esta definido en el mismo elemento
    console.log("Color del texto: " + parrafo.style.color);
    console.log("Tamaño de la fuente: " + parrafo.style.fontSize);

    // Solución para la consulta de propiedades en hojas de estilo CSS
    let estilos = window.getComputedStyle(parrafo);
    console.log(estilos.getPropertyValue("padding"));
  }
  window.cambiarEstilo = cambiarEstilo;

  function cambiarColorFondo() {
    // Apuntar a div
    let cuadro = document.querySelector("div");
    let estilos = window.getComputedStyle(cuadro);

    //No funciona!!!
    //console.log("Color fondo: " + cuadro.style.backdroungColor);
    let colorFondo = estilos.getPropertyValue("background-color");

    if (colorFondo == "rgb(211, 211, 211)") {
      cuadro.style.setProperty("background-color", "lightblue");
    } else {
      cuadro.style.setProperty("background-color", "lightgrey");
    }

    console.log("Color fondo: " + colorFondo);
  }

  function cambiarColorTexto() {
    // Apuntar a div
    let cuadro = document.querySelector("div");
    let estilos = window.getComputedStyle(cuadro);
    let colorTexto = estilos.getPropertyValue("color");

    if (colorTexto == "rgb(0, 0, 0)") {
      cuadro.style.setProperty("color", "green");
    } else {
      cuadro.style.setProperty("color", "black");
    }

    console.log("Color texto: " + colorTexto);
  }

  function cambiarTamanioFuente() {
    // Apuntar a div
    let cuadro = document.querySelector("div");
    let estilos = window.getComputedStyle(cuadro);
    let tamanioFuente = estilos.getPropertyValue("font-size");

    if (tamanioFuente == "16px") {
      cuadro.style.setProperty("font-size", "32px");
    } else {
      cuadro.style.setProperty("font-size", "16px");
    }
  }

  function cambiarVision() {
    let parrafo = document.getElementById("p3");
    let visibilidad = parrafo.style.visibility;
    if (visibilidad == "hidden") {
      parrafo.style.visibility = "visible";
    } else {
      parrafo.style.visibility = "hidden";
    }
  }

  function cambiarParrafo() {
    let parrafo = document.getElementById("p3_2");
    let display = parrafo.style.display;
    if (display == "" || display == "block") {
      parrafo.style.display = "none";
    } else {
      parrafo.style.display = "block";
    }
  }

  
  window.cambiarColorFondo = cambiarColorFondo;
  window.cambiarColorTexto = cambiarColorTexto;
  window.cambiarTamanioFuente = cambiarTamanioFuente;
  window.cambiarVision = cambiarVision;
  window.cambiarParrafo = cambiarParrafo;
};
