window.onload = function () {
  let formulario = document.forms[0];
  let listaCasillas = document.getElementsByName("opcion");

  formulario.onsubmit = function (evento) {
    // Validacion: comprobar
    let contador = 0;

    for (let i = 0; i < listaCasillas.length; i++) {
      if (listaCasillas[i].checked) {
        contador++;
      }
    }

    if (contador == 0) {
      // No hay nada selecionado y por tanto paro el submit
      evento.preventDefault();
      // alert("No hay nada seleccionado");
      // INformar al usuario con un elemento html que vamos a crear con un div
      // Comprobamos si ya existe
      let div = document.getElementById("divMensaje");
      if (div == null) {
        let div = document.createElement("div");
        div.setAttribute("id", "divMensaje");
        let texto = document.createTextNode("No hay nada seleccionado");
        div.appendChild(texto);
        let listabr = document.querySelectorAll("br");
        formulario.insertBefore(div, listabr[3]);
      }
    }
  };

  // Manejador para las casilla
  for (let i = 0; i < listaCasillas.length; i++) {
    listaCasillas[i].onclick = function () {
      // Comprueba si existe el div para borrarlo
      let div = document.getElementById("divMensaje");
      if (div != null) {
        // si existe
        // Borrar
        let padre = div.parentNode;
        padre.removeChild(div);
      }
    };
  }
};
