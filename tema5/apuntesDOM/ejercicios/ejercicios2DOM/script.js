
window.onload = function () {
  /**
   * Ejercicio 6: Crea cinco botones y coloca como value un color diferente a cada uno. Cada vez
   * que se pulse uno de los botones, el fondo de la página debe cambiar al color indicado por ese
   * botón. Usar: document.body.style.backgroundColor para cambiar el color del fondo
   */
  function cambiarColor(boton) {
    document.body.style.backgroundColor = boton.value;
  }
  window.cambiarColor = cambiarColor;


  /**
   * Ejercicio 7: Crea una tabla con 4 filas y 4 celdas por fila. Usando atributos de HTML, coloca
   * un borde y un tamaño de 400x400px y deja el fondo en blanco.
   * 
   * a) Crea el código Javascript necesario para que cada vez que se pulse sobre una celda, esa
   * celda se vuelva de color negro. (Nota: habrá que usar this). celda.style.backgroundColor
   * 
   * b) Mejora el ejercicio anterior para que cada vez que se pulse sobre una celda, esta cambie
   * a negro o a blanco alternativamente según corresponda.
   * 
   * c) Super mejora: define una lista de 4 colores y ahora cada vez que se pulsa sobre una celda,
   * esta va cambiando de color siguiendo la lista de colores definida (si llega al final de la lista,
   * vuelve al principio).
   */
  function cambiarColorCelda(celda) {
    const colores = ["white", "red", "blue", "yellow", "purple"];
    let indiceColor = 0;

    function buscarIndice(color, posicion) {
        if (celda.style.backgroundColor == color) {
        indiceColor = posicion; 
        }
      }

    colores.forEach(buscarIndice);
    
    celda.style.backgroundColor = (indiceColor == (colores.length -1)) ? colores[0] : colores[indiceColor + 1] ;

   // celda.style.backgroundColor = (celda.style.backgroundColor == "white") ? "black" : "white" ;
  
    }
  window.cambiarColorCelda = cambiarColorCelda;

  /**
   * Ejercicio 8: Implementa el efecto ROLLOVER sobre una imagen: al pasar el ratón 
   * por encima, cambia la imagen. 
   * Al sacar el cursor fuera, la imagen vuelve a su estado original.
   */
  function cambiarFoto(imagen) {
    if (imagen.src == "unnamed.webp") {
      imagen.setAttribute("src", "abuelito.png");
    } else{
      imagen.setAttribute("src", "unnamed.webp");
    }
  }

  /* function cambiarFotoEntrar(imagen) {
     imagen.src = "abuelito.png";
     imagen.alt = "abuelito";
  }

    function cambiarFotoSalir(imagen) {
       imagen.src = "unnamed.webp";
       imagen.alt = "sombrita";
  }*/
  // window.cambiarFoto = cambiarFoto;

  window.cambiarFotoEntrar = cambiarFotoEntrar;
  window.cambiarFotoSalir = cambiarFotoSalir;
  }
