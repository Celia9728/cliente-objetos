// FUNCIONES
// Mostrar array
function mostrarArray(array) {
  let indice = "Indice: ";
  let valor = "Valor:  ";

  for (let i = 0; i < array.length; i++) {
    indice += i + "   ";
    if (array[i] < 10) {
      valor += array[i] + "   ";
    } else {
      valor += array[i] + "  ";
    }
  }
  console.log(indice);
  console.log(valor);
}

/**
 * # Ejercicio 20
 * El ácido desoxirribonucleico, ADN, es la principal molécula de almacenamiento
 * de información en los sistemas biológicos. Está compuesto por cuatro bases de ácido nucleico:
 * guanina ("G"), citosina (`"C"`), adenina ("A") y timina ("T").
 * El ácido ribonucleico, ARN, es la principal molécula mensajera de las células. El ARN difiere
 * ligeramente del ADN en su estructura química y no contiene timina. En el ARN, la timina se
 * sustituye por otro ácido nucleico, el uracilo ('U').
 *
 * Crea una función que traduzca una cadena dada de ADN a ARN.
 *
 * La cadena de entrada puede tener una longitud arbitraria, incluso puede estar vacía. Se garantiza
 * que toda cadena de entrada es válida, es decir, que cada cadena de entrada sólo estará formada
 * por 'G', 'C', 'A' y/o 'T' en cualquier orden.
 */
function ejercicio20() {
  let fraseUsuario = "";
  fraseUsuario = prompt("Introduce la cadena para traducir de ADN a ARN");

  // Transformar la frase en un array
  // comprobrar con foreach y traducir
  // volver a transformar en cadena
  function ADNaARN(letra) {
    if (letra == "T") {
      return (letra = "U");
    } else {
      return letra;
    }
  }

  let arrayFrase = fraseUsuario.split("");
  let arrayFinal = arrayFrase.map(ADNaARN);
  let cadenaFinal = arrayFinal.join("");

  console.log(arrayFrase);
  console.log(arrayFinal);
  console.log(cadenaFinal);
}

/**
 * Ejercicio 21: Crea un script que filtre una lista de nombres y devuelva otra lista solo con los
 * que son amigos tuyos.
 * Como eres una persona muy “especial”, tú solo eres amigo/a de aquellas personas cuyo nombre
 * se componga exactamente de 4 letras.
 */
function ejercicio21() {
  function esAmigo(nombre) {
    if (nombre.length == 4) {
      return nombre;
    }
  }

  let entrada = ["Luis", "Estela", "Ángel", "Enya", "Jose Antonio"];
  let amigos = entrada.filter(esAmigo);
  console.log(amigos);
}

/**
 * Ejercicio 22: Define un array con los siguientes colores: red, yellow, green, white,
 * blue, brown, pink y black . Crea un script que solicite 8 palabras al usuario y las almacene
 * en otro array.
 *
 * Ordena ese array (el del usuario) de forma que, si aparecen colores del array de colores, estos
 * queden al principio del array y el resto de palabras al final. Muéstralo por consola
 */
function ejercicio22() {
  let arrayColores = [
    "red",
    "yellow",
    "green",
    "white",
    "blue",
    "brown",
    "pink",
    "black",
  ];
  let palabraUsuario = "";
  let arrayUsuario = [];

  for (let i = 0; i < 8; i++) {
    palabraUsuario = prompt("Introduce la palabra");
    arrayUsuario.push(palabraUsuario);
  }

  let color = [];
  for (let i = 0; i < arrayUsuario.length; i++) {
    for (let j = 0; j < arrayColores.length; j++) {
      if (arrayUsuario[i] == arrayColores[j]) {
        color.push(arrayUsuario[i]);
        arrayUsuario.splice(i, 1);
      }
    }
  }

  let arrayFinal = color.concat(arrayUsuario);
  console.log(arrayFinal);
}

/**
 * Ejercicio 23: Crea una función llamada likes la cual va a recibir como único parámetro un
 * array de nombres. Esta función debe devolver una cadena siguiendo el patrón que se muestra
 * en el ejemplo siguiente:
 */
function ejercicio23() {
  let nombres = ["Peter"];
  let nombres2 = ["Peter"];
  let nombres3 = ["Max", "John", "Mark"];
  let cadena = "";

  function likes(array) {
    for (let i = 0; i < array.length; i++) {
      if (array.length == null) {
        cadena += "no one ";
      }
    }
  }
}

/**
 * Ejercicio 24: Realiza un script que pida 10 números por teclado (entre 0 y 99) y que los
 * almacene en un array. A continuación, muestra el contenido de ese array junto al índice de cada
 * número (mira el dibujo). Usa la consola para ello.
 *
 * Seguidamente el script pedirá dos posiciones a las que llamaremos inicial y final. Debes
 * comprobar que inicial es menor que final y que ambos números están entre 0 y 9. Si no es así,
 * vuelve a pedirlos.
 * A continuación, coloca el número de la posición inicial en la posición final, rotando el resto de
 * los números para que no se pierda ninguno.
 */
function ejercicio24() {
  let numero;
  let arrayNumeros = [];

  for (let i = 0; i < 10; i++) {
    do {
      numero = parseInt(
        prompt(`Numero ${i + 1}:Introduce un numero entre 0 y 99`)
      );
    } while (numero < 0 || numero > 99 || isNaN(numero));
    arrayNumeros.push(numero);
  }
  console.log(arrayNumeros);

  // Mostrar array
  mostrarArray(arrayNumeros);

  do {
    do {
      numeroInicial = parseInt(prompt("Introduce el nuevo inicial"));
    } while (
      numeroInicial < 0 ||
      numeroInicial > arrayNumeros.length ||
      isNaN(numeroInicial)
    );
    do {
      numeroFinal = parseInt(prompt("Introduce el nuevo final"));
    } while (
      numeroFinal < 0 ||
      numeroFinal > arrayNumeros.length ||
      isNaN(numeroFinal)
    );
  } while (numeroInicial > numeroFinal);

  // Guardarme el valor de la posicion inicial
  // Borrar la posicion inicial con el splice(se reordena solo)
  // Añadir con un splice (posicion, borrar(0), añadir)

  let valorPosicionInicial = arrayNumeros[numeroInicial];

  console.log("Numero inicial: " + numeroInicial);
  console.log("Numero final: " + numeroFinal);

  console.log("Borrando el numero inicial");
  arrayNumeros.splice(numeroInicial, 1);
  mostrarArray(arrayNumeros);

  console.log("Array añadiendo el numero inicial en la posicion final");
  arrayNumeros.splice(numeroFinal, 0, valorPosicionInicial);
  mostrarArray(arrayNumeros);
}

/**
 * Ejercicio 25: Un restaurante nos ha encargado una aplicación para colocar a los clientes en sus
 * mesas. En una mesa se pueden sentar de 0 (mesa vacía) a 4 comensales (mesa llena).
 *
 * El funcionamiento es el siguiente:
 * Cuando llega un cliente se le pregunta cuántos son. Como el programa no está preparado para
 * colocar a grupos mayores a 4, si un cliente solicita una mesa con mas comensales (pej, 6), el
 * programa dará el mensaje “Lo siento, no admitimos grupos de 6, haga grupos de 4 personas
 * como máximo e intente de nuevo” y volverá a preguntar.
 *
 * Para cada grupo nuevo que llega, se busca siempre la primera mesa libre (con 0 personas). Si
 * no quedan mesas libres, se busca una donde haya hueco para todo el grupo (por ejemplo, si el
 * grupo es de dos personas, se podrá colocar en mesas donde haya una o dos personas).
 *
 * Cada vez que se sientan nuevos clientes se debe mostrar el estado de las mesas.
 * Los grupos no se pueden romper, aunque haya huecos sueltos suficientes.
 */
function ejercicio25() {
  let salon = [];
  let numMesas = 0;
  let numClientes = 0;
  let sentados = false;
  let numNegativo = false;

  do {
    numMesas = parseInt(
      prompt("Introduce el numero de mesas que tiene el salon.")
    );
  } while (isNaN(numMesas) || numMesas < 1);

  // Rellenar las mesas con comensales.
  for (let i = 0; i < numMesas; i++) {
    salon[i] = random(0, 4);
  }

  console.log("Mesas al empezar: " + salon);

  do {
    // Preguntar al cliente cuantos son
    do {
      numClientes = parseInt(
        prompt("Introduce el numero de personas que sois.")
      );
      if (numClientes > 4) {
        alert(`Losiento,no admitimos grupos de ${numClientes}, haga grupos de 4 personas
                como máximo e intente de nuevo`);
      }
    } while (numClientes > 4 || isNaN(numClientes));

    if (numClientes < 0) {
      numNegativo = true;
      sentados = true;
    }

    if (!numNegativo) {
      console.log(`El usuario pide una mesa para ${numClientes}`);
    }

    // Buscar mesas vacias
    if (!sentados) {
      for (let i = 0; i < salon.length; i++) {
        if (salon[i] == 0) {
          salon[i] += numClientes;
          console.log(`Por favor, Siéntese en la mesa ${i + 1}`);
          sentados = true;
          break;
        }
      }
    }

    // Buscar mesas con gente
    if (!sentados) {
      for (let i = 0; i < salon.length; i++) {
        if (salon[i] + numClientes <= 4) {
          salon[i] += numClientes;
          console.log(`Por favor, Siéntese en la mesa ${i + 1}`);
          sentados = true;
          break;
        }
      }
    }

    if (!sentados) {
      alert(`Lo sentimos, pero no tenemos hueco para ${numClientes} personas`);
    }

    // Reiniciar la variable sentados
    sentados = false;

    console.log(
      "Estado de las mesas: " + salon
        // new Intl.ListFormat(["es-ES"], { type: "conjunction" }).format(salon.map(String))
    );
  } while (!numNegativo);
}

function ejercicio26() {
  let comensales = 0;
  let numeroMesas = 0;
  let mesas = [];

  //pedir numero de mesas del resturante y controlar la entrada
  do {
    numeroMesas = parseInt(prompt("¿Con cuántas mesas cuenta el restaurante?"));
  } while (numeroMesas <= 0 || isNaN(numeroMesas));
  console.log("El resturante cuenta con " + numeroMesas + " mesas");

  //montar mesas con aleatorios
  for (let i = 0; i < numeroMesas; i++) {
    mesas.push(0 + parseInt(Math.random() * (4 - 0 + 1)));
  }
  console.log(mesas);

  do {
    //pedir numero de comensales y controlar la entrada
    do {
      comensales = parseInt(prompt("¿Cuántos comensales sois?"));
      if (comensales > 4) {
        alert(
          "No admitimos grupos de " +
            comensales +
            ". Haga grupos de 4 personas máximo. Intentalo de nuevo"
        );
      }
    } while (comensales > 4 || isNaN(comensales));

    if (comensales > 0) {
      console.log("Sois " + comensales + " comensales");
    } else {
      ("No querías venir a comer.");
    }

    //controlar donde sentar a los comensales en el array
    let grupoSentado = false; //semaforo

    //primero las mesas vacías
    for (let i = 0; i < mesas.length; i++) {
      if (mesas[i] === 0) {
        mesas[i] = comensales;
        grupoSentado = true;
        console.log(`El usuario pide una mesa para ${comensales}`);
        console.log(`Se sientan en la mesa ${i}`);
        break;
      }
    }

    //No hay mesa vacía, donde quepan sin pasarse de 4 que es el tope por mesa
    if (!grupoSentado) {
      for (let i = 0; i < mesas.length; i++) {
        if (mesas[i] + comensales <= 4) {
          mesas[i] += comensales;
          grupoSentado = true;
          console.log(`El usuario pide una mesa para ${comensales}`);
          console.log(`Se sientan en la mesa ${i}`);
        } else {
          console.log("No hay mesas disponibles");
        }
      }
    }

    console.log(mesas);
  } while (comensales < 0);
}

/**
 * Funcion random entre un numero y otro
 */
function random(valorInicial, valorFinal) {
  // valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1));

  return (
    valorInicial + parseInt(Math.random() * (valorFinal - valorInicial + 1))
  );
}
