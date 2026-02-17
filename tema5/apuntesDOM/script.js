// array = HTMLCollection

// Cuando usamos el document.get ... accedemos a la referencia de memoria donde se encuentra el elemento del DOM

// Siempre hacemos el elemento onload
window.onload = function () {
  /**
   * Selecionar por etiqueta (coge todas las p).
   * Devuelve un array con todas la p.
   */
  let parrafos = document.getElementsByTagName("p");
  console.log(parrafos);

  // Recorrer para visualizar el contenido
  for (let i = 0; i < parrafos.length; i++) {
    console.log(parrafos[i].textContent);
  }

  // Recorrer para cambiar el contenido
  for (let i = 0; i < parrafos.length; i++) {
    parrafos[i].textContent = `Este es el parrafo numero: ${i + 1}`;
  }

  // Funcionalidad al pulsar un boton
  function mostrarNombre() {
    /**
     * Selecionar el input por el atributo name
     * Devuelve un array
     */
    let inputs = document.getElementsByName("usuario");
    console.log(inputs);

    if (inputs.length == 0) {
      alert("No se encuentra el campo de texto con el name usuario");
    } else {
      let nombre = inputs[0].value; // Accedo a su valor
      if (nombre == "") {
        // Otra opcion: nombre.lenght == 0
        alert("No has introducido nada.");
      } else {
        alert("Nombre introducido " + nombre);
      }
    }
  }

  // Añadir el metodo al objeto window, para que se pueda ver fuera
  window.mostrarNombre = mostrarNombre;

  /**
   * Selecionar elementos de nuestro DOM que pertenezcan a una determinada clase
   * Devuelve un array
   */
  // Los elementos de la clase nav-link
  let enlaces = document.getElementsByClassName("nav-link");
  console.log(enlaces);

  // Cambiar el color de fondo accediendo al atributo style --> backgroundColor
  for (let i = 0; i < enlaces.length; i++) {
    enlaces[i].style.backgroundColor = "lightblue";
  }

  /**
   * Selecionar un unico elemento por id
   * Devuelve un unico elemento
   */
  let homelink = document.getElementById("home-link");
  console.log(homelink);

  // Cambiar el enlace a home.html
  homelink.href = "home.html";

  // Cambiar el texto
  homelink.textContent = "Página principal";

  // ------- FUNCIONES BASE - Vinieron con Js 6 -------

  /**
   * Se coge a traves de selectores CSS
   * Devuelve un solo elemento (el primer elemento que se encuentre que cumpla con la condicion)
   */
  let parrafo = document.querySelector("div p");
  console.log(parrafo);

  parrafo.textContent = "Hola Mundo";
  parrafo.style.color = "red";

  /**
   * Se coge a traves de selectores CSS
   * Devuelve todos los elementos que cumplan la condicion
   */
  let parrafo2 = document.querySelectorAll("div p");
  for (let i = 0; i < parrafo2.length; i++) {
    parrafo2[i].textContent = "Adios Mundo";
    parrafo2[i].style.color = "blue";
  }

  // Transformar a un array de verdad
  let lista = document.getElementsByTagName("...");
  // Transformar en array
  let nuevoArray = Array.from(lista);

  let parrafo3 = document.getElementById("parrafo");
  console.log(parrafo3);

  // Crear un un js
  function modificarTabla() {
    // Seleccionar el elemento tabla
    let tabla = document.getElementById("miTabla");
    console.log(tabla);

    // Selecionar el valor de los atributos (solo para mostrar el valor)

    // Notacion clasica
    // let ancho = tabla.width;
    // let border = tabla.border;
    // let altura = tabla.height;

    // Nueva forma de acceder a los atributos
    let ancho = tabla.getAttribute("width");
    let border = tabla.getAttribute("border");
    let altura = tabla.getAttribute("height");

    // Mostrar por consola los atributos
    console.log("Ancho inicial: " + ancho);
    console.log("Border inicial: " + border);
    console.log("Altura inicial: " + altura);

    // Modificar atributos
    // tabla.width = "500px";
    // tabla.border = "4px";
    // tabla.height = "500px";

    // Modificar con la nueva forma de acceso a atributos
    tabla.setAttribute("width", "500px");
    tabla.setAttribute("border", "6px");
    tabla.setAttribute("height", "500px");

    // Volver a leer
    ancho = tabla.getAttribute("width");
    border = tabla.getAttribute("border");
    altura = tabla.getAttribute("height");

    // Mostrar atributos
    console.log("Ancho inicial: " + ancho);
    console.log("Border inicial: " + border);
    console.log("Altura inicial: " + altura);

    parrafo3.setAttribute("align", "center");
    console.log(parrafo3);
  }
  window.modificarTabla = modificarTabla;
};
