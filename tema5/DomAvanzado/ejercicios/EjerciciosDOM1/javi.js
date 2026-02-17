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

  let meter = document.getElementById("idmeter");
  let valorM = parseInt(meter.getAttribute("value"));

  let progress = document.getElementById("idprogress");
  let valorP = parseInt(progress.getAttribute("value"));

  function sumarMeter() {
    if (valorM < 100) {
      valorM += 5;
      meter.setAttribute("value", valorM);
    } else {
      clearInterval(tempMeter);
    }
  }
  function sumarProgress() {
    if (valorP < 100) {
      valorP += 5;
      progress.setAttribute("value", valorP);
    } else {
      clearInterval(tempProgress);
    }
  }

  let tempProgress;
  let tempMeter;

  function descargar() {
    
    tempMeter = setInterval(sumarMeter, 300);
  }

  function cargar() {
    tempProgress = setInterval(sumarProgress, 300);
  }
  window.descargar = descargar;
  window.cargar = cargar;
};
