window.onload = function () {
  let inputs = document.querySelectorAll("input[name=language]");

  document.getElementById("btn").onclick = function () {
    if (this.textContent == "MarcarTodos") {
      // Marcar todo
      for (let i = 0; i < inputs.length; i++) {
        inputs[i].checked = true;
      }

      this.textContent = "DesmarcarTodos";
    } else {
      // Desmarcar todo
      for (let i = 0; i < inputs.length; i++) {
        inputs[i].checked = false;
      }

      this.textContent = "MarcarTodos";
    }
  };

  // Manejadores de eventos para las casillas
  for (let i = 0; i < inputs.length; i++) {
    inputs[i].onclick = function () {
      // Cada vez que pulsamos una casilla comprobamos cuantos estan seleccionados
      // Seleccionados
      let contadorMarcados = 0;
      for (let j = 0; j < inputs.length; j++) {
        if (inputs[j].checked) {
          contadorMarcados++;
        }
      }

      if (contadorMarcados == inputs.length) {
        // Todos marcados
        document.getElementById("btn").textContent = "DesmarcarTodos";
      } else {
        document.getElementById("btn").textContent = "MarcarTodos";
      }
    };
  }
};
