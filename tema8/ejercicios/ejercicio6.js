window.onload = function () {
  let listaRadio = document.querySelectorAll("input[type='radio']");
  let listaOption = document.querySelectorAll("select > option");
  let div = document.querySelector("div");

  for (let i = 0; i < listaRadio.length; i++) {
    listaRadio[i].onclick = function () {
      for (let j = 0; j < listaRadio.length; j++) {
        if (listaRadio[j].checked) {
          div.style.setProperty("background-color", listaRadio[j].value);
        }
      }
    };

    listaOption[i].onclick = function () {
      for (let j = 0; j < listaOption.length; j++) {
        if (listaOption[j].selected) {
          div.style.setProperty("background-color", listaOption[j].value);
        }
      }
    };
  }

  
};
