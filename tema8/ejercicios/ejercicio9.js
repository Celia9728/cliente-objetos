window.onload = function () {
  let formulario = document.forms[0];
  let elementos = formulario.elements;
  let boton = elementos["validar"];
  let nombre = elementos["nombre"];
  let edad = elementos["edad"];
  let email = elementos["email"];
  let condiciones = elementos["condiciones"];

  formulario.onsubmit = function (evento) {
    // Errores
    let existenErrores = false;

    // Validar nombre
    if (nombre.value.trim() == "") {
      mensajeError(nombre, "No puede estar vacio");
      existenErrores = true;
    } else if (nombre.value.length < 3) {
      mensajeError(nombre, "El nombre debe ser mas largo");
      existenErrores = true;
    }

    // Validar edad
    let edadNum = parseInt(edad.value);
    if (edad.value.trim() == "") {
      mensajeError(edad, "No puede estar vacio");
      existenErrores = true;
    } else if (isNaN(edadNum)) {
      mensajeError(edad, "Debe de ser un numero");
      existenErrores = true;
    } else if (edadNum < 12 || edadNum > 120) {
      mensajeError(edad, "Debe de ser entre 12 y 120");
      existenErrores = true;
    }

    // Validar email
    if (email.value.trim() == "") {
      mensajeError(email, "No puede estar vacio");
      existenErrores = true;
    } else {
      let arrayEmailArroba = email.value.split("");

      let posicionArroba = encontrarCaracter(arrayEmailArroba, "@");

      if (posicionArroba != -1) {
        let arrayEmailPunto = email.value.substring(posicionArroba).split("");

        let posicionPunto = encontrarCaracter(arrayEmailPunto, ".");

        if (posicionPunto == -1) {
          mensajeError(email, "Introduce un punto");
          existenErrores = true;
        }
      } else {
        mensajeError(email, "Introduce un @");
        existenErrores = true;
      }
    }

    // Validar checbox
    if (!condiciones.checked) {
      mensajeError(condiciones, "Acepta los terminos o te mato");
      existenErrores = true;
    }

    if (existenErrores) {
      evento.preventDefault(); // Parar el onsumbit
    }
  };

  let inputs = document.querySelectorAll("input");
  for (let i = 0; i < inputs.length; i++) {
    inputs[i].oninput = function () {
      let parrafosError = document.querySelectorAll("p");

      for (let j = 0; j < parrafosError.length; j++) {
        if (parrafosError[j].className == this.name) {
          parrafosError[j].remove();
        }
      }
    };
  }

  // Buscar caracteres
  function encontrarCaracter(arrayEmail, caracter) {
    let encontrada = false;
    let posicionCaracter = -1;

    arrayEmail.forEach(function (letra, pos) {
      if (caracter == letra && !encontrada) {
        encontrada = true;
        posicionCaracter = pos;
      }
    });
    return posicionCaracter;
  }

  // Mensaje de error
  function mensajeError(input, error) {
    let parrafo = document.createElement("p");
    let existeMensaje = false;
    parrafo.setAttribute("class", input.name);
    let texto = document.createTextNode(error);
    parrafo.appendChild(texto);

    let padre = input.parentNode;
    let parrafosError = document.querySelectorAll("div > p");

    for (let i = 0; i < parrafosError.length; i++) {
      if (parrafosError[i].className == input.name) {
        padre.replaceChild(parrafo, parrafosError[i]);
        existeMensaje = true;
      }
    }

    if (!existeMensaje) {
      padre.appendChild(parrafo);
    }
  }
};
