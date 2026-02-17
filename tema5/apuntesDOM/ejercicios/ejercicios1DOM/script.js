window.onload = function () {
  /**
   * Ejercicio 1: Crea un enlace que vaya a google. Crea dos botones junto al enlace:
   * • Al pulsar el primero, muestra en un alert la URL a dónde va el enlace y su texto.
   * • Al pulsar el segundo, cambia la URL a otra diferente y su texto por “he cambiado”
   */
  let a = document.querySelector("a");

  function muestraURL() {
    let url = a.getAttribute("href");
    let texto = a.innerHTML;
    alert("Esta es la URL: " + url + ", y su texto: " + texto);
  }

  function cambiarURL() {
    a.setAttribute("href", "https://instituto.medac.es/");
    a.innerHTML = "he cambiado";
  }

  window.muestraURL = muestraURL;
  window.cambiarURL = cambiarURL;

  /**
   * Ejercicio 2: Crea tres botones y a continuación crea una tabla en de 4 filas y 4 columnas.
   * Usando atributos HTML, coloca un borde, unas medidas de 300x300px y una alineación al
   * centro. Al pulsar sobre los botones:
   */
 function mostrar() {
    let table = document.getElementById("numero2")

    let ancho = table.getAttribute("width")
    let alto = table.getAttribute("height")

        alert(ancho + " de ancho y " + alto + " de alto")

        alto = prompt ("dame la altura nueva ");
        table.setAttribute("height", alto)

        ancho = prompt ("dame el ancho nuevo ");
        table.setAttribute("width", ancho)

        alert(ancho + " de ancho y " + alto + " de alto")

    }
    function bordeTamaño() {
         let table = document.getElementById("numero2");
         let borde = table.getAttribute("border");
         alert(borde + " mide el borde");
         borde = prompt ("dame el borde nuevo ");
        table.setAttribute("border", borde)
    }
    function posiciones() {
         let table = document.getElementById("numero2");
         let posicion = table.getAttribute("align");
        if (posicion == "center") {
             table.setAttribute("align", "right")
        }else if(posicion == "right"){
            table.setAttribute("align", "left")
        }else{
            table.setAttribute("align", "center")
        }
    }
    window.posiciones = posiciones;
    window.mostrar = mostrar;
    window.bordeTamaño = bordeTamaño;


  /**
   * Ejercicio 3: Crea un DIV con el número 0 en su interior. Bajo el DIV, coloca dos botones: uno
   * para sumar y otro para restar.
   *  - Si se pulsa el botón para sumar, se incrementa en uno el número que hay en el DIV en ese
   * momento.
   *  - Si se pulsa el botón restar, se decrementa en uno el número que hay en el DIV en ese
   * momento
   */
  let contador = document.querySelector("#contador");
  let contenido = parseInt(contador.textContent);

  function sumar() {
    contenido++;
    contador.textContent = contenido;
  }

  function restar() {
    contenido--;
    contador.textContent = contenido;
  }
  window.sumar = sumar;
  window.restar = restar;

  /**
   * Ejercicio 4: Crea una galería de fotos (al menos 5 fotos) que posea un botón para avanzar y
   * otro para retroceder.
   *
   * • El botón para avanzar hará que se muestre la siguiente foto cada vez que se pulse. Si se
   * llega al final de la lista de imágenes, el botón deja de funcionar.
   *
   * • El botón para retroceder hará que se muestre la foto anterior cada vez que se pulse. Si se
   * llega al principio de la lista de imágenes, el botón deja de funcionar.
   *
   * b) Mejorar el ejercicio haciendo que el botón correspondiente se deshabilite cuando se
   * alcanza el final/principio de la lista de fotos.
   */
  let galeria = [
    "galeria/img1.jpeg",
    "galeria/img2.jpeg",
    "galeria/img3.jpeg",
    "galeria/img4.jpeg",
    "galeria/img5.jpeg",
  ];

  let imagen = document.querySelector("img");
  let posicionActual = 0;
  let botonAvanzar = document.querySelector("#avanzar");
  let botonRetroceder = document.querySelector("#retroceder");

  function avanzar() {
    if (posicionActual < galeria.length - 1) {
      //botonRetroceder.disabled = 0;
      botonRetroceder.removeAttribute("disabled");
      posicionActual++;
      imagen.setAttribute("src", galeria[posicionActual]);
      console.log(posicionActual);
    }
    if (posicionActual == galeria.length - 1) {
      botonAvanzar.setAttribute("disabled", "1");
    }
  }

  function retroceder() {
    if (posicionActual > 0) {
      // botonAvanzar.disabled = 0;
      botonAvanzar.removeAttribute("disabled");
      posicionActual--;
      imagen.setAttribute("src", galeria[posicionActual]);
    }
    if (posicionActual == 0) {
      botonRetroceder.setAttribute("disabled", "1");
    }
  }
  window.avanzar = avanzar;
  window.retroceder = retroceder;

  /**
   * Ejercicio 5: Crea un párrafo en HTML y ponle la clase “uno”. Usando CSS, coloca un fondo,
   * un borde, una anchura y un color/tam de letra para esa clase. Crea la clase “dos” similar a la
   * lase “uno” pero con valores diferentes.
   * a) Cuando se haga click sobre el párrafo, cambia de la clase “uno” a la clase “dos”.
   * b) Cada vez que haga click en el párrafo, cambia de clase alternativamente.
   */

  let parrafo = document.querySelector("#parrafoColor");
  function cambiarEstilos() {
    let clase = parrafo.getAttribute("class");
    if (clase == "uno") {
      parrafo.setAttribute("class", "dos");
    } else {
      parrafo.setAttribute("class", "uno");
    }
  }
  window.cambiarEstilos = cambiarEstilos;
};
