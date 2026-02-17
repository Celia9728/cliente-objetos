window.onload = function () {
  // Paso 1: Crear el nuevo nodo
  let parrafo = document.createElement("p");
  // Crear texto
  let texto = document.createTextNode("Este parrafo es nuevo");
  // Unir los nodos
  parrafo.appendChild(texto);

  // Paso 2: Obtener la referencia del padre del nodo a sustituir
  let div = document.getElementById("capa");
  let padre = div.parentNode;

  // Paso 3: Usamos replaceChild para reemplazar
  padre.replaceChild(parrafo, div); // ( NUEVO / ANTIGUO )

  function sustituir() {
    // Paso 1: Crear el nuevo nodo
    let li = document.createElement("li");

    // Crear texto
    let texto = document.createTextNode("Tarea que sustituye");

    // Añadir texto al li
    li.appendChild(texto);

    // Paso 2: Obtener la referencia del padre
    let elementos = document.querySelectorAll("li");
    let ultimo = elementos[elementos.length - 1];
    let padre = ultimo.parentNode;

    // Paso 3: Sustituir
    padre.replaceChild(li, ultimo);
  }

  window.sustituir = sustituir;
};
