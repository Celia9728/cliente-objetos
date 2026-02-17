window.onload = function () {
  let temp;

  function desplazarDerecha() {
    let imagen = document.querySelector("img");

    let estilos = window.getComputedStyle(imagen);
    let margen = parseInt(estilos.getPropertyValue("left"));
    margen += 20;
    imagen.style.setProperty("left", margen + "px");
  }

  function mover() {
    temp = setInterval(desplazarDerecha, 100);
  }

  function parar() {
    clearInterval(temp);
  }

  window.mover = mover;
  window.parar = parar;

  // EJERCICIO 15
  let tempMeter;

  function sumarMeter() {
    let meter = document.querySelector("meter");
    let valor = parseInt(meter.value);
    valor += 5;
    meter.value = valor;
  }

  function descargar() {
    let meter = document.querySelector("meter");
    let valor = parseInt(meter.value);

    if (valor < 100) {
      tempMeter = setInterval(sumarMeter, 300);
    } else {
    }
  }

  window.descargar = descargar;
};
