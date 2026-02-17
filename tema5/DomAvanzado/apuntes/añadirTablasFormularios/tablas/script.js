window.onload = function () {
  let contador = 1;

  function anadirFila() {
    //Crear fila: tr
    // Paso 1:
    let fila = document.createElement("tr");

    // Paso 2: Atributos?
    // Paso 3: texto?

    // Crear td 1
    // Paso 1: Crear el elemento
    let dato1 = document.createElement("td");
    // Paso2: atributo?
    // Paso: texto
    let texto1 = document.createTextNode("producto" + contador);
    contador++;
    // Paso4: añadir el texto al td
    dato1.appendChild(texto1);

    // Crear td 2
    let dato2 = document.createElement("td");

    // Generamos el texto
    let precioAleatorio = 1 + (1 + Math.random() * 100).toFixed(2);
    let texto2 = document.createTextNode(precioAleatorio + " €");

    // Añadir el texto 2 al td
    dato2.appendChild(texto2);

    // Añadir los td al tr - los datos a la fila
    fila.appendChild(dato1);
    fila.appendChild(dato2);

    // Añadir la fila a la tabla
    // APuntamos a la tabla
    let tabla = document.querySelector("table");
    tabla.appendChild(fila);
  }

  window.anadirFila = anadirFila;
};
