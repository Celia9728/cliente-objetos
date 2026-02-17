window.onload = function () {
  let checkbox = document.querySelectorAll("input");
  let select = document.querySelector("select");

  for (let i = 0; i < checkbox.length; i++) {
      checkbox[i].onclick = function () {
        let option = document.querySelectorAll("select > option");
      if (this.checked) {
        let option = document.createElement("option");
        let texto = document.createTextNode(this.value);
        option.setAttribute("value", this.value);
        option.appendChild(texto);
        select.appendChild(option);
      } else {
        for (let j = 0; j < option.length; j++) {
          console.log(checkbox[i].value);
          console.log(option[j].value);

          if (option[j].value == checkbox[i].value) {
            select.removeChild(option[j]);
          }
        }
      }
    };
  }
};
