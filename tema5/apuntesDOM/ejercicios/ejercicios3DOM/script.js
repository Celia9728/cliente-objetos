window.onload = function () {
  /**
   * Ejercicio 9: Repite el apartado a) del ejercicio 5 de esta relación, pero esta vez no uses clases
   * (toca directamente todas las propiedades CSS que necesites).
   */
  function cambiarEstilos(parrafo) {
    let estilos = window.getComputedStyle(parrafo);

    let colorFondo = estilos.getPropertyValue("background-color");
    let borde = estilos.getPropertyValue("border");
    let ancho = estilos.getPropertyValue("width");
    let colorLetra = estilos.getPropertyValue("color");

    // Cambiar color fondo
    if (colorFondo == "rgb(255, 182, 193)") {
      parrafo.style.setProperty("background-color", "rgb(144, 238, 144)");
    } else {
      parrafo.style.setProperty("background-color", "rgb(255, 182, 193)");
    }

    // Cambiar borde
    console.log(borde);
    if (borde == "2px solid rgb(0, 0, 0)") {
      parrafo.style.setProperty("border", "5px dotted black");
    } else {
      parrafo.style.setProperty("border", "2px solid rgb(0, 0, 0)");
    }

    // Cambiar ancho
    if (ancho == "100%") {
      parrafo.style.setProperty("width", "50%");
    } else {
      parrafo.style.setProperty("width", "100%");
    }

    // Cambiar color
    if (colorLetra == "rgb(0, 0, 255)") {
      parrafo.style.setProperty("color", "rgb(255, 0, 0)");
    } else {
      parrafo.style.setProperty("color", "rgb(0, 0, 255)");
    }
  }
  window.cambiarEstilos = cambiarEstilos;

  /**
   * Ejercicio 10: Crea tres DIV de tamaño 100x100px y con un color de fondo diferente
   * cada uno.
   * Al pasar por encima de alguno de esos DIVs, el color de fondo
   * de la página debe cambiar al
   * color que tenga el DIV sobre el que está el cursor del ratón
   *
   * b) Añade el código necesario para que el color de la página vuelva
   * a su color original si el cursor del ratón no está encima de ninguno
   * de los DIVs del ejercicio.
   */
  function cambiarFondo(div) {
    //let fondo = div.style.backgroundColor;
    //document.body.style.backgroundColor = fondo;
  }
  window.cambiarFondo = cambiarFondo();

  /**
   * Ejercicio 11: Crea tres DIV de tamaño 300x100px con un color de fondo distinto cada uno y
   * con un texto en su interior que indique “Soy el DIV X” (siendo X un número del uno al tres).
   *
   * a) Oculta el segundo DIV usando la propiedad visibility de CSS. Consigue que ese DIV
   * “vuelva a aparecer” sí y solo sí, el cursor del ratón se coloca en el primer DIV.
   *
   * b) Oculta el segundo DIV usando la propiedad display de CSS. Consigue que ese DIV “vuelva
   *  aparecer” sí y solo sí, el cursor del ratón se coloca en el primer DIV.
   *
   */
  function aparecerDivVisibilidad() {
    let div2 = document.querySelector("#div2");
    let visibilidad = div2.style.visibility;

    if (visibilidad == "hidden") {
      div2.style.visibility = "visible";
    } else {
      div2.style.visibility = "hidden";
    }
  }

  function desaparecerDivDisplay() {
    let div2_2 = document.querySelector("#div2_2");
    let display = div2_2.style.display;

    if (display == "none") {
      div2_2.style.display = "block";
    } else {
      div2_2.style.display = "none";
    }
  }
  window.aparecerDivVisibilidad = aparecerDivVisibilidad;
  window.desaparecerDivDisplay = desaparecerDivDisplay;

  /**
   * Ejercicio 12: Coloca una imagen dentro de un DIV con position: absolute. Crea dos botones:
   * • Al pulsar uno de ellos la imagen debe moverse 5px hacia la derecha de la pantalla.
   * • Al pulsar el otro, la imagen debe moverse 5px hacia la izquierda de la pantalla.
   * Nota: Recuerda la posición (0,0) de la página web al usar top/left/right/bottom
   *
   * b) Mejora el ejercicio haciendo que la imagen no pueda salirse de los límites de la pantalla.
   * Nota: realiza el cálculo a ojo, ya aprenderemos a obtener las medidas de la página
   * correctamente.
   *
   * c) Coloca un botón para resetear los valores de posición de la imagen.
   */
  function desplazarDerecha() {
    let imagen = document.getElementById("imagen");
    let estilos = window.getComputedStyle(imagen);
    let margen = parseInt(estilos.getPropertyValue("left"));
    let derecha = parseInt(estilos.getPropertyValue("right"));
    margen += 5;
    // imagen.style.left = margen;
    if (derecha > 0) {
      imagen.style.setProperty("left", margen + "px");
    }
  }

  function desplazarIzquierda() {
    let imagen = document.getElementById("imagen");
    let estilos = window.getComputedStyle(imagen);
    let margen = parseInt(estilos.getPropertyValue("left"));
    console.log(margen);
    margen -= 5;
    if (margen >= 0) {
      imagen.style.setProperty("left", margen + "px");
    }
  }

  window.desplazarDerecha = desplazarDerecha;
  window.desplazarIzquierda = desplazarIzquierda;

  /**
   * Ejercicio 13: Crea el efecto SPOILER que se puede ver en foros
   * y otras páginas. Se oculta elcontenido de un elemento (pej, un párrafo)
   * y sólo se muestra el mensaje “Mostrar”.
   * Al hacer click sobre dicho mensaje, se muestra el contenido del elemento
   * y el mensaje cambia a “Ocultar”. Si se pulsa sobre ese mensaje,
   * el elemento vuelve a su estado original
   * (contenido oculto y mensaje “Mostrar”).
   */
  function spoiler(boton) {
    let parrafo = document.querySelector("#parrafoSpoiler");
    let valorBoton = boton.value;
    let visibilidad = parrafo.style.visibility;

    if (valorBoton == "mostrar") {
      boton.value = "ocultar";
      boton.textContent = "Ocultar";
      parrafo.style.visibility = "visible";
    } else {
      boton.value = "mostrar";
      boton.textContent = "Mostrar";
      parrafo.style.visibility = "hidden";
    }
  }
  window.spoiler = spoiler;
};
