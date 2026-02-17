window.onload = function () {
  document.getElementById("btn").onclick = function () {
    let formulario = document.forms[0];
    let inputNombre = formulario.elements[0];
    let texto = inputNombre.value;

    let inputCopia = formulario.elements["copia"];
    inputCopia.value = texto;

    
  };
};
