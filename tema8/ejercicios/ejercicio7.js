window.onload = function () {
  let dni = document.querySelector("#dni");
  const letrasDNI = [
    "T",
    "R",
    "W",
    "A",
    "G",
    "M",
    "Y",
    "F",
    "P",
    "D",
    "X",
    "B",
    "N",
    "J",
    "Z",
    "S",
    "Q",
    "V",
    "H",
    "L",
    "C",
    "K",
    "E",
  ];     

  dni.onblur = function () { // Cuando pierda el foco
    // Confirmar la longitud
    if (this.value.trim().length != 9) {
      console.log("Longitud incorrecta");
    } else {
      let numerosDNI = this.value.substring(0, 8);
      let letraDNI = this.value.substring(8).toUpperCase();
      let arrayNumeros = numerosDNI.split("");

      let todosNumeros = true;

      for (let i = 0; i < arrayNumeros.length; i++) {
        if (isNaN(arrayNumeros[i])) {
          todosNumeros = false;
        }
      }

      if (todosNumeros) {
        let resultadoDivision = numerosDNI % 23;

        if (letraDNI == letrasDNI[resultadoDivision]) {
          console.log("Todo correcto");
        } else {
          console.log("Letra mal");
        }
      }
    }
  };
};
