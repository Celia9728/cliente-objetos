window.onload = function () {
  document.getElementById("mostrar").onclick = function () {
    // Mostrar en consola el elemento seleccionado por el usuario
    let select = document.getElementById("aficiones");

    /*if (select.multiple) {
      // No se puede acceder en el este caso al value porque me daría solo el primero
    }*/

    if (!select.multiple) {
      console.log(select.value);
      console.log(select.selectedIndex); // Para sacar el indice de la opcion
      console.log(select.multiple); // Para sacar si es multiple o no
    }

    // Array con las opciones del select
    let listaOpciones = select.options;
    console.log(listaOpciones);

    // Acceso al texto d elas opciones
    // Texto de la primera opción
    console.log(listaOpciones[0].text);

    // Acceso al value de la opción
    console.log(listaOpciones[2].value);

    // Para saber si la opción esta selecionada
    console.log(listaOpciones[1].selected); // booleano

    // Para saber en que posicion esta la opcion con un value "musica"
    for (let i = 0; i < listaOpciones.length; i++) {
      if (listaOpciones[i].value == "musica") {
        console.log(listaOpciones[i].index);
      }
    }

    for (let j = 0; j < listaOpciones.length; j++) {
      if (listaOpciones[j].selected) {
        console.log("opcion:" + listaOpciones[j].text);
      }
    }
  };

  // Manejador de evento onchange sobre el select
  document.getElementById("aficiones").onchange = function () {
    // Sacamos por consola el texto de la opcion seleciona
    // Opciones
    let listaOpciones = this.options;
    console.log(listaOpciones[this.selectedIndex].text);
  };
};
