window.onload = function () {
  let lista1 = document.querySelector("#lista1");
  let lista2 = document.querySelector("#lista2");

    lista1.onchange = function () {
      let option = document.createElement("option");
      let texto = "";

        console.log(lista1.value);

      if (lista1.value == "Intel") {
        texto = "HD 3000, HD 4000, IRIS 600";
      } else if (lista1.value == "AMD") {
        texto = "RX Series 500, Vega Series, RX Series 6000";
      } else if (lista1.value == "Nvidia") {
        texto = " GTX Serie 1000, GTX Serie 2000, GTX Serie 3000";
      }

      option.value = lista1.value;
      option.textContent = texto;

      lista2.appendChild(option);
    };
  
};
