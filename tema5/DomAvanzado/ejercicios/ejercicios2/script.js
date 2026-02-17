window.onload = function () {
  /**
   * Ejercicio 1: En HTML, crea una lista de 3 elementos y el botón “Añadir”. Al pulsar sobre el
   * botón, se le pide al usuario que meta una cadena de texto y se creará una nueva entrada en la
   * lista con el texto indicado.
   */
  function anadir() {
    // Apuntar al padre
    let padre = document.querySelector("ul");

    // Pedir al usuario un texto y crear un nodo texto con el
    let texto = document.createTextNode(prompt("Introduce el texto a añadir"));

    // Crear elemento para añadir
    let li = document.createElement("li");

    // Introducir el texto en el elemento
    li.appendChild(texto);

    // Introducir el li en la lista
    padre.appendChild(li);
  }
  window.anadir = anadir;

  /**
   * Ejercicio 2: En HTML, crea un párrafo con varias líneas de texto, y tres botones: ‘Generar’,
   * ‘Borrar Viejo’, ‘Borrar Nuevos’ (deshabilitado) y ‘Sustituir’. Nada lleva ID así que no puedes
   * usar getElementById.
   *
   * En CSS, crea dos clases para maquetar el párrafo (pon anchura, altura, borde, tamaño de
   * letra…) y haz que el párrafo anterior pertenezca a la primera clase.
   * Programa el siguiente funcionamiento de los botones:
   *
   * • Generar: cada vez que se pulse, crea un nuevo párrafo similar al que ya existe, pero maquetado
   * con la segunda clase. Todos los párrafos generados serán hermanos.
   *
   * • Borrar Viejo: elimina el párrafo que sale por defecto en la página. Al hacer eso, este botón y
   * el botón ‘Sustituir’ quedan bloqueados.
   *
   * • Borrar Nuevos: este botón está bloqueado al principio y se desbloquea al pulsar el botón
   * ‘Generar’. Su cometido es borrar TODOS los párrafos generados por el botón generar.
   *
   * • Sustituir: este botón sustituye el párrafo inicial por una tabla de dos filas y dos celdas con
   * números en su interior. Recuerda que este botón estará bloqueado si se borra el párrafo inicial
   * con el botón ‘Borrar Viejo’. Al hacer esto, este botón y el botón Borrar Viejo quedan
   * deshabilitados
   */

  function generarParrafoNuevo(boton) {
    // Crear nuevo parrafo
    let parrafoNuevo = document.createElement("p");

    // Crear el contenido
    let texto = document.createTextNode("rjkhngksdvrhtilughiultrehg");

    // Incluir a la p la clase 2
    parrafoNuevo.setAttribute("class", "clase2");

    // Incluir el texto al parrafo
    parrafoNuevo.appendChild(texto);

    // Incluir el nuevo parrafo antes del primer boton (el que se pasa por parametro)
    document.body.insertBefore(parrafoNuevo, boton);

    // Apuntar a todos los botones
    const botones = document.querySelectorAll("button");

    function habilitarBorrarNuevos(boton) {
      if (boton.textContent == "Borrar nuevos") {
        boton.removeAttribute("disabled");
      }
    }

    botones.forEach(habilitarBorrarNuevos);
  }

  window.generarParrafoNuevo = generarParrafoNuevo;

  function borrarParrafoViejo() {
    // Apuntar al parrafo viejo a traves de la clase 1
    let parrafoViejo = document.querySelector(".clase1");

    console.log(parrafoViejo);
    // APuntar al padre
    let padre = parrafoViejo.parentNode;

    // Borrar la p
    padre.removeChild(parrafoViejo);

    // Apuntar al boton sustituir y el boton borrar viejo
    const botones = document.querySelectorAll("button");

    function desabilitarSustituir(boton) {
      if (
        boton.textContent == "Sustituir" ||
        boton.textContent == "Borrar viejo"
      ) {
        boton.setAttribute("disabled", "1");
      }
    }
    botones.forEach(desabilitarSustituir);
  }

  window.borrarParrafoViejo = borrarParrafoViejo;

  function BorrarParrafoNuevo(boton) {
    // Apuntar a todos los parrafos nuevos
    // let parrafo2 = document.getElementsByClassName("clase2");
    let parrafosNuevos = document.querySelectorAll(".clase2");

    console.log(parrafosNuevos);
    //console.log(parrafo2);

    // Apuntar al padre
    const padre = parrafosNuevos[0].parentNode;

    for (let i = 0; i < parrafosNuevos.length; i++) {
      // Borrar todos los parrafos nuevos
      padre.removeChild(parrafosNuevos[i]);
    }

    // Deshabilitar boton de borrar nuevos (porque ya no hay)
    boton.setAttribute("disabled", "1");
  }
  window.BorrarParrafoNuevo = BorrarParrafoNuevo;

  /**
   * Sustituir: este botón sustituye el párrafo inicial por una tabla de dos filas y dos celdas con
   * números en su interior. Recuerda que este botón estará bloqueado si se borra el párrafo inicial
   * con el botón ‘Borrar Viejo’. Al hacer esto, este botón y el botón Borrar Viejo quedan
   * deshabilitados
   */
  function sustituirParrafoAntiguo() {
    // Parrafo antiguo
    const parrafoAntiguo = document.querySelector(".clase1");

    // Apuntar al padre
    const padre = parrafoAntiguo.parentNode;

    // Crear tabla
    let table = document.createElement("table");

    // Crear el contenido de la tabla
    let contador = 0;
    for (let i = 0; i < 2; i++) {
      let tr = document.createElement("tr");
      for (let j = 0; j < 2; j++) {
        let td = document.createElement("td");
        let texto = document.createTextNode(contador);

        td.appendChild(texto);
        contador++;
        tr.appendChild(td);
      }
      table.appendChild(tr);
    }

    // Reemplazar
    padre.replaceChild(table, parrafoAntiguo);

    // Desactivar boton Borrar viejo
    const botones = document.querySelectorAll("button");

    function desabilitarBorrarViejo(boton) {
      if (
        boton.textContent == "Sustituir" ||
        boton.textContent == "Borrar viejo"
      ) {
        boton.setAttribute("disabled", "1");
      }
    }
    botones.forEach(desabilitarBorrarViejo);
  }
  window.sustituirParrafoAntiguo = sustituirParrafoAntiguo;

  /**
   * Ejercicio 3: Crea un programa que se dispare al pulsar el único botón de la página.
   * Ese programa se va a encargar de crear de forma dinámica
   * una tabla cada vez que se pulse.
   *
   * Para ello, preguntará al usuario por pantalla el número de filas y el número de celdas por fila
   * que tendrá tabla. Dichos números deben ser enteros positivos e inferiores a 10. Si esto no
   * ocurre, vuelve a pedirse el número correspondiente.
   */
  function generarTabla(boton) {
    const MAX_FILAS_COLUMNAS = 10;
    let filas = 0;
    let columnas = 0;

    do {
      filas = parseInt(prompt("Introduzca el numero de filas"));
    } while (isNaN(filas) || filas <= 0 || filas >= MAX_FILAS_COLUMNAS);

    do {
      columnas = parseInt(prompt("Introduzca el numero de columnas"));
    } while (
      isNaN(columnas) ||
      columnas <= 0 ||
      columnas >= MAX_FILAS_COLUMNAS
    );

    /**
     * Cada tabla creada debe pertenecer a la clase “tabla” de CSS para que quede bien maquetada
     * (decide un estilo para tu tabla). Además, cada celda creada DEBE TENER en su interior el
     * número de fila a la que pertenece. Pej: Se pulsa el botón y el usuario introduce 3 filas y 3
     * columnas:
     */
    // Apuntar al div
    let div = document.querySelector("#solucion");

    // Crear una tabla
    let table = document.createElement("table");

    // Ponerle una clase
    table.setAttribute("class", "tabla");

    // Rellenar la tabla
    for (let i = 0; i < filas; i++) {
      let tr = document.createElement("tr");
      for (let j = 0; j < columnas; j++) {
        let td = document.createElement("td");
        let texto = document.createTextNode(i + 1);
        td.appendChild(texto);
        tr.appendChild(td);
      }
      table.appendChild(tr);
    }

    div.appendChild(table);
  }

  window.generarTabla = generarTabla;

  /**
   * Ejercicio 4: Crea un programa que se dispare al pulsar los 2 botones existentes en la página
   * (agregar y borrar). Ese programa se va a encargar de crear de forma dinámica una lista no
   * ordenada cuyos elementos serán enlaces (http:// ). Se deberá solicitar al usuario la dirección
   * que se quiere incluir en la lista. Al pulsar sobre esos enlaces se abrirán en una nueva ventana
   * del navegador. El botón agregar añade un enlace al final de la lista y el botón borrar elimina
   * todos los elementos de la lista. Para borrar puedes probar a usar la variable innerHTML vista
   * en temas anteriores.
   */

  // Funcion agregar
  function agregarEnlaces() {
    // Enlace del usuario
    let enlaceUsuario = prompt("Introduzca un enlace http://");

    // Texto para meter en el enlace
    let texto = document.createTextNode(enlaceUsuario);

    // Crear un li
    let li = document.createElement("li");

    // Crear una a
    let a = document.createElement("a");

    // Añadir el atributo para que el enlace se abra en otra pestaña
    a.setAttribute("target", "_blank");

    // Añadir el enlace al href
    a.setAttribute("href", enlaceUsuario);

    // Añadir el texto al a
    a.appendChild(texto);

    // Añadir la a al li
    li.appendChild(a);

    // Llamar al padre de li
    let padre = document.querySelector("#divlista > ul");

    // Añadir el li al padre
    padre.appendChild(li);
  }

  window.agregarEnlaces = agregarEnlaces;

  //Funcion borrar
  function borrarEnlaces() {
    // Apuntar al ul
    let ul = document.querySelector("#divlista > ul");

    ul.innerHTML = "";
  }
  window.borrarEnlaces = borrarEnlaces;

  /**
   * Ejercicio 5: Genera un HTML que contenga dos divs con forma de cuadros
   * uno al lado del otro con algún fondo claro y sin texto. Bajo esos divs
   * tendremos un botón ¡Generar! Debajo tendremos otro div con el mismo estilo
   * y bajo él un botón ¡Compara!
   */
  function generar(boton) {
    // Llamo a los divs
    let divs = document.querySelectorAll(".ej5");

    // Generar los numeros random
    let numeroDiv1 = random(1, 50);
    let numeroDiv2 = random(1, 50);

    // Introducir los texto en los divs
    divs[0].textContent = numeroDiv1;
    divs[1].textContent = numeroDiv2;

    // Deshabilitar boton
    boton.setAttribute("disabled", "1");

    // Habilitar el boton compara
    const botones = document.querySelectorAll("button");

    function desabilitarSustituir(boton) {
      if (boton.textContent == "Compara") {
        boton.removeAttribute("disabled");
      }
    }
    botones.forEach(desabilitarSustituir);
  }
  window.generar = generar;

  // Funcion comparar
  function comparar(boton) {
    // Llamo a los divs
    let divs = document.querySelectorAll(".ej5");

    // Sacar los textCOntent
    let numeroDiv1 = parseInt(divs[0].textContent);
    let numeroDiv2 = parseInt(divs[1].textContent);

    // Resultado de la comparacion
    divs[2].textContent = numeroDiv1 > numeroDiv2 ? numeroDiv1 : numeroDiv2;

    // Desabilitar el boton comparar
    boton.setAttribute("disabled", "1");

    // Habilitar el boton generar
    const botones = document.querySelectorAll("button");

    function desabilitarSustituir(boton) {
      if (boton.textContent == "Generar") {
        boton.removeAttribute("disabled");
      }
    }
    botones.forEach(desabilitarSustituir);
  }

  window.comparar = comparar;

  /**
   * Funcion random entre un numero y otro
   */
  function random(valorInicial, valorFinal) {
    // valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1));

    return (
      valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1))
    );
  }
};
