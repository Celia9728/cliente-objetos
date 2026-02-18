window.addEventListener("load", function () {
  // Defino un objeto literal
  const musico1 = {
    nombre: "Bob",
    apellido: "Dylan",
    fechaNacimiento: {
      dia: 24,
      mes: 5,
      año: 1941,
    },
    discos: ["Disco1", "Disco2", "Disco3"],
  };

  // Transformar un objeto literal a un string con notación JSON
  let string = JSON.stringify(musico1);

  console.log(string);

  let textoJSON =
    '{"nombre":"Bob","apellido":"Dylan","fechaNacimiento":{"dia":24,"mes":5,"año":1941},"discos":["Disco1","Disco2","Disco3"]}';

  let musico2 = JSON.parse(textoJSON);
  console.log(musico2);
});
