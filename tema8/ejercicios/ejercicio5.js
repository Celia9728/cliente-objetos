window.onload = function () {
  let boton = document.querySelector("button");
  let textarea = document.querySelector("textarea");
  let parrafo = document.createElement("p");
  document.body.appendChild(parrafo);

  boton.onclick = function () {
    let div = document.createElement("div");
    let textoCortado = textarea.value.substring(0, 50);
    let texto = document.createTextNode(textoCortado);

    console.log(texto);

    div.setAttribute("class", "maquetado");
    div.appendChild(texto);

    // let padre = document.parentNode;
    document.body.appendChild(div);
  };

  textarea.oninput = function () {
    let longitud = textarea.value.length;

    if (longitud >= 100) {
      textarea.value = textarea.value.substring(0, 100 - 1);
    }
    parrafo.textContent = longitud;
  };
};
