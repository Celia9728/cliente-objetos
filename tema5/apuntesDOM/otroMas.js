window.onload = function () {
  function modificarTitulo() {
    let titulo = document.getElementsByTagName("h2"); // ARRAY
    console.log("InnerHTML: " + titulo[0].innerHTML);
    console.log("TextContent: " + titulo[0].textContent);

    // LO interpreta como texto por lo tanto no aplica la etiqueta <u>
    // titulo[0].textContent = "<u>Este es el nuevo titulo</u>";
    titulo[0].innerHTML = "<u>Este es el nuevo titulo</u>";
  }

  function cambiarClase() {
    // Direccionar la p
    let parrafo = document.getElementById("parrafo");

    //leo la clase
    let clase = parrafo.getAttribute("class");

    // Cambiar clase
    if (clase == "estiloOriginal") {
      // parrafo.className = "nuevoEstilo"; // Notacion antigua
      parrafo.setAttribute("class", "nuevoEstilo"); // Notacion nueva
    } else {
      parrafo.setAttribute("class", "estiloOriginal"); // Notacion nueva
    }
  }

  window.modificarTitulo = modificarTitulo;
  window.cambiarClase = cambiarClase;
};
