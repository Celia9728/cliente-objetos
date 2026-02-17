window.onload = function () {
  // Sacar un array con todos los radios
  let radios = document.getElementsByName("color");

  let btn = (document.querySelector("#btn").onclick = function () {
    // Sacar por consola el valor del radio selecionado

    for (let i = 0; i < radios.length; i++) {
      if (radios[i].checked) {
        console.log(radios[i].value);
      }
    }
  });

  // Manejador sobre el radio
  for (let i = 0; i < radios.length; i++) {
    radios[i].onclick = function () {
      console.log(this.value);
    };
  }
};
