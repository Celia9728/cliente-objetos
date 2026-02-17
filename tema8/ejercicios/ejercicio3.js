window.onload = function () {
  let inputs = document.querySelectorAll("input");
  let botonEuros = document.querySelector("#convertirEuros");
  let botonDolar = document.querySelector("#convertirDolar");
  let botonConvertir = document.querySelector("#convertir");
  let select = document.querySelector("select");
  let lista = select.options;

  botonEuros.onclick = function () {
    let dolares = inputs[0].value;

    inputs[1].value = !isNaN(dolares)
      ? (dolares * 0.83).toFixed(2) + "€"
      : "Introduce un numero";
  };

  botonDolar.onclick = function () {
    let euros = inputs[2].value;
    console.log(euros);

    inputs[3].value = !isNaN(euros)
      ? (euros / 0.83).toFixed(2) + "$"
      : "Introduce un numero";
  };

  botonConvertir.onclick = function () {
    if (lista[0].selected) {
      let dolares = inputs[4].value;

      inputs[5].value = !isNaN(dolares)
        ? (dolares * 0.83).toFixed(2) + "€"
        : "Introduce un numero";
    } else {
      let euros = inputs[4].value;
      console.log(euros);

      inputs[5].value = !isNaN(euros)
        ? (euros / 0.83).toFixed(2) + "$"
        : "Introduce un numero";
    }
  };
};
