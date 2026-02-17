window.onload = function () {
  function desplazarDerecha() {
    let imagen = document.getElementById("imagen");
    let estilos = window.getComputedStyle(imagen);
    let margen = parseInt(estilos.getPropertyValue("left"));
    margen += 5;
    // imagen.style.left = margen;
    imagen.style.setProperty("left", margen + "px");
    
}

  window.desplazarDerecha = desplazarDerecha;
};