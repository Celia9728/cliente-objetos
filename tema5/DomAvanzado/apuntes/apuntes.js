window.onload = function () {
  // Funcion para incrementar el contador

  function incrementarContador() {
    let cuenta = document.querySelector("div");
    let numero = parseInt(cuenta.textContent);
    numero++;
    cuenta.textContent = numero;
  }

  let temp = setInterval(incrementarContador, 1000);

  function controlarCuenta() {
    let boton = document.querySelector("button");
    let texto = boton.textContent; // "Pausar / "Reaunudar"

    if (texto == "Pausar") {
      clearInterval(temp);
      boton.textContent = "Reanudar";
    } else {
      // Reanudar
      temp = setInterval(incrementarContador, 1000);
      boton.textContent = "Pausar";
    }
  }
  window.controlarCuenta = controlarCuenta;
};
