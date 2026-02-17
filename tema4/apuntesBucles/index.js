function ejercicio1() {
  let confirmar;

  for (let i = 0; i <= 10; i++) {
    console.log(i);
    confirmar = prompt("continua= (si/no)");
    if (confirmar == "no") {
      break;
    }
  }

  for (let i = 0; i <= 10 && confirmar != "no"; i++) {
    console.log(i);
    confirmar = prompt("continuo? (si/no)");
  }
}

function ejercicio2() {
  let cadena = "";
  for (let i = 0; i <= 9; i++) {
    cadena = `Tabla de multiplicar del ${i} \n`;
    for (let j = 0; j <= 9; j++) {
      cadena += `${i} x ${j} = ${i * j} \n`;
    }
    console.log(cadena);
  }
}
