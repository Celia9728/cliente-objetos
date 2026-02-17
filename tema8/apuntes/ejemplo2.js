window.onload = function () {
  let formulario = document.forms[0];
  let checkbox = formulario.elements["agree"];
  console.log(checkbox.value);
  console.log(checkbox.checked); // true o false

  checkbox.onclick = function () {
    console.log(checkbox.checked);
  };
};
