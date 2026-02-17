window.onload = function () {
  function cambiarTexto() {
    let parrafo = document.getElementsByTagName("p");
    console.log(parrafo[0].innerHTML);

    // Modificarlo con un texto en cursiva
    parrafo[0].innerHTML = "<em> Este es el nuevo contenido </em>";
    console.log(parrafo[0].innerHTML);
  }

  function copiarTexto() {
    let parrafoOrigen = document.getElementById("source");
    let parrafoDestino = document.getElementById("destination");

    parrafoDestino.innerHTML = parrafoOrigen.innerHTML;
  }

  window.cambiarTexto = cambiarTexto;
  window.copiarTexto = copiarTexto;
  

};
