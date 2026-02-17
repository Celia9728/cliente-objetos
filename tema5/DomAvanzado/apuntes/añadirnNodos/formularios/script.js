window.onload = function () {
  let campo = 2;

  function anadirCampo() {
    // Crear texto suelto "Campo Adicional X"
    let texto = document.createTextNode("Campo Adicional " + campo + ": ");

    // Generar input
    let input = document.createElement("input");
    // Atributos
    input.setAttribute("type", "text");
    input.setAttribute("id", "input" + campo);
    input.setAttribute("name", "name" + campo);
    campo++;

    // Generar el br
    let br = document.createElement("br");

    // Añadir al formulario
    // Apuntar al formulario
    let formulario = document.querySelector("form");

    // Añadir el texto
    // formulario.appendChild(texto);
    // formulario.appendChild(input);
    // formulario.appendChild(br);

    // Apuntamos al boton de envio
    let boton = document.getElementById("enviar");

    formulario.insertBefore(texto, boton);
    formulario.insertBefore(input, boton);
    formulario.insertBefore(br, boton);
  }
  window.anadirCampo = anadirCampo;
};
