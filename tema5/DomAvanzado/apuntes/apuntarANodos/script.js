window.onload = function () {
  // Seleccionar el primer pparafo y sacar su texto por pantalla
  let container = document.getElementById("container");
  let primerHijo = container.firstElementChild; // Apunta al primer hijo
  let primerParrafo = primerHijo.nextElementSibling; // Apunta al hermano siguiente
  console.log(primerParrafo.textContent);

  // Seleccionar el segundo parrafo
  let segundoParrafo = primerParrafo.nextElementSibling; // Apunta al siguiente
  console.log(segundoParrafo.textContent);

  // Seleccionar el ultimo parrafo
  let ultimoParrafo = container.lastElementChild; // Apunta al ultimo hijo
  console.log(ultimoParrafo.textContent);

  // Retroceder desde el ultimo al segundo
  let previo = ultimoParrafo.previousElementSibling; // Apunta al hermano anterior
  console.log(previo.textContent);

  // Número de hijos del div
  let hijos = container.children; // Un array con todos los hijos
  console.log(hijos.length);

  // --- Selecionar los elementos pero puede ser texto o comentario ---
  let hijosV2 = container.childNodes;
  console.log(hijosV2.length); // Sale 9. Cuenta los hijos y los saltos de lineas.

  let parent = document.getElementById("parent");
  let listaHijos = parent.children;
  console.log(listaHijos.length); // 2 - POrque no cuenta el texto suelto
  
  listaHijos = parent.childNodes;
  console.log(listaHijos.length);
  console.log(listaHijos);

};
