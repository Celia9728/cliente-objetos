window.onload = function () {
  // Accedo a traves de metodos DOM al primer form

  let primerForm = document.getElementById("cuenta1");

  // Acceso a traves del document.forms

  let listaFormularios = document.forms;
  console.log(listaFormularios);

  let primero = listaFormularios[0];

  let otroprimero = listaFormularios["cuenta1"];

  let otroprimeromas = listaFormularios["form1"];

  console.log(primerForm); // DOM
  console.log(primero);
  console.log(otroprimero);
  console.log(otroprimeromas);

  // Acceso a atributos action y method
  console.log(primero.action);
  console.log(primero.getAttribute("method"));

  // -------------------------------

  let boton = document.getElementById("btn");
  boton.onclick = function () {
    // Leer el user y el pass del formulario 2 y mandarlo a consola.
    // Acceso a los elementos de un formulario
    let forms = document.forms;

    let segundoFormulario = forms[1];

    let usuario = segundoFormulario.elements[0];
    let pass = segundoFormulario.elements["password2"];

    console.log(usuario.value);
    console.log(pass.value);
  };
};
