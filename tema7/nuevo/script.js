window.onload = function () {
  let boton = document.querySelector("button");

  boton.onclick = function () {
    generarTabla();
  };

  function generarTabla() {
    let numFilas = parseInt(prompt("Introduzca fila"));
    let numColumnas = parseInt(prompt("Introduzca columna"));

    let tabla = document.createElement("table");
    tabla.setAttribute("border", "1");

    let tr, td, texto;
    let x = 1;
    // Creamos las filas
    for (let i = 0; i < numFilas; i++) {
      tr = document.createElement("tr");
      for (let j = 0; j < numColumnas; j++) {
        td = document.createElement("td");
        // Texto
        texto = document.createTextNode("Celda" + x);
        x++;
        td.appendChild(texto);
        td.ondblclick = function () {
          this.style.backgroundColor =
            this.style.backgroundColor == "white" ? "lightcoral" : "white";
          this.style.fontStyle =
            this.style.fontStyle == "normal" ? "italic" : "normal";
        };
        td.ondblclick = function () {
          let imagen = prompt("INtroduce el nombre de la imagen");
          // Crei ek bidi imagen
          let img = document.createElement("img");
          img.setAttribute("src", imagen);
          img.setAttribute("alt", "no existe");
          this.textContent = "";
          this.appendChild(img);
        };
        tr.appendChild(td);
      }
      tabla.appendChild(tr);
    }
    document.body.appendChild(tabla);
  }
};
