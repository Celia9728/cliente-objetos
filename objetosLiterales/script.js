window.addEventListener("DOMContentLoaded", function () {
  // Definimos un objeto literal

  let perro = {
    nombre: "Javi",
    color: "Gris",
    edad: 2123456,
    macho: true,
    ladrar: function () {
      return `${perro.nombre} puede ladrar`;
    },
    hola: function () {
      console.log("hola");
    },
  };

  console.log(perro);

  // Notacion punto
  console.log(perro.color);
  console.log(perro.macho);

  // Notacion corchete
  console.log(perro["nombre"]);
  console.log(perro["edad"]);

  console.log(perro.ladrar);
  console.log(perro.hola);
  perro.hola();

  // Añadir nuevos elementos
  perro.tamaño = "Grande";
  console.log(perro.tamaño);

  // Modificar elementos existentes
  perro.tamaño = "Pequeño";

  // Borrar propiedades
  delete perro.edad;
  console.log(perro);

  // for ... in
  let perro2 = {
    nombre: "Alex",
    color: "multicolor",
    edad: 26,
    macho: false,
    ladrar: function () {
      return `${perro.nombre} puede ladrar`;
    },
  };

  for (let clave in perro2) {
    console.log("Clave: " + clave + ". Valor" + perro2[clave]);
  }

  let libro = {
    titulo: "Manual de JS",
    nSerie: "18C2",
    autores: ["Pedro Martinez", "Ana León"],
    editorial: {
      nombre: "Planeta",
      pais: "España",
    },
  };

  console.log(libro);

  console.log(libro.nombre);
  console.log(libro.autores[1]);
  console.log(libro.editorial.pais);
  console.log(libro.editorial["pais"]);

  console.log("----------------- Recorrido ------------------");

  for (let clave in libro) {
    console.log(libro[clave]);
  }

  for (let clave in libro.editorial) {
    console.log(libro.editorial[clave]);
  }

  // Bucle tradicional para recorrer el array
  for (let i = 0; i < libro.autores.length; i++) {
    console.log(libro.autores[i]);
  }

  console.log("----------------- Bucle of -----------------");

  // Bucle for ... of
  for (let autor of libro.autores) {
    console.log(autor);
  }
});
