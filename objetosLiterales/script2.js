window.addEventListener("DOMContentLoaded", function () {
  let listaActividades = document.getElementById("lista");
  let select = document.getElementById("filtrarCategorias");
  let btnPlazas = this.document.getElementById("btnPlazas");

  const actividades = [
    {
      titulo: "Introducción a JavaScript",
      nivel: "Básico",
      duracion: 6,
      plazas: 5,
      categoria: "Web",
    },
    {
      titulo: "HTML y CSS práctico",
      nivel: "Básico",
      duracion: 8,
      plazas: 0,
      categoria: "Web",
    },
    {
      titulo: "POO en JavaScript",
      nivel: "Medio",
      duracion: 6,
      plazas: 3,
      categoria: "Programación",
    },
    {
      titulo: "SQL desde cero",
      nivel: "Básico",
      duracion: 10,
      plazas: 2,
      categoria: "Bases de datos",
    },
    {
      titulo: "Consultas avanzadas SQL",
      nivel: "Avanzado",
      duracion: 8,
      plazas: 0,
      categoria: "Bases de datos",
    },
    {
      titulo: "APIs con fetch y JSON",
      nivel: "Medio",
      duracion: 6,
      plazas: 4,
      categoria: "Web",
    },
  ];

  // Crear las tarjetas de cada actividad
  function pintarTarjetas(actividades) {
    let div,
      tituloAct,
      h2,
      nivelAct,
      parrafo,
      duracionAct,
      plazasAct,
      categoriaAct;

    // Recorrer el array de actividades
    for (let actividad of actividades) {
      // EN actividad tendemos un objeto
      // Creo un div

      div = document.createElement("div");
      div.setAttribute("class", "card");

      //Titulo
      tituloAct = actividad.titulo;
      h2 = document.createElement("h2");
      h2.textContent = tituloAct;
      div.appendChild(h2);

      // Nivel
      nivelAct = actividad.nivel;

      // Añadir el div al div lista
      listaActividades.appendChild(div);
      parrafo = document.createElement("p");
      parrafo.innerHTML = `<b>Nivel:</b> ${nivelAct}`;
      div.appendChild(parrafo);

      // Duracion
      duracionAct = actividad.duracion;
      parrafo = document.createElement("p");
      parrafo.innerHTML = `<b>Duracion:</b> ${duracionAct}`;
      div.appendChild(parrafo);

      // Plazas
      plazasAct = actividad.plazas;
      parrafo = document.createElement("p");
      parrafo.innerHTML = `<b>Plazas:</b> ${plazasAct}`;
      div.appendChild(parrafo);

      // Categoria
      categoriaAct = actividad.categoria;
      parrafo = document.createElement("p");
      parrafo.innerHTML = `<b>Categoria:</b> ${categoriaAct}`;
      div.appendChild(parrafo);
    }
  }
  pintarTarjetas(actividades);

  /*
  const categoriasRepetidas = [];

  for (let actividad of actividades) {
    //console.log(actividad.categoria);
    categoriasRepetidas.push(actividad.categoria);
  }

  const categorias = [];

  for (const categoria1 of categoriasRepetidas) {
    let contador = 0;

    for (const categoria2 of categorias) {
      if (categoria1 == categoria2) {
        contador++;
      }
    }

    if (contador == 0) {
      categorias.push(categoria1);
    }
  }

  console.log(categorias);*/

  /*
  for (const categoria of categorias) {
    let option = document.createElement("option");
    option.setAttribute("value", categoria);
    option.textContent = categoria;

    select.appendChild(option);
  }*/

  function estaYa(cat) {
    let esta = false;
    for (let i = 0; i < listaCategorias.length; i++) {
      if (listaCategorias[i] == cat) {
        esta = true;
      }
    }
    return esta;
  }

  // Creacion de las opciones del select
  let listaCategorias = [];
  let cat;

  // Recorrer las actividades para sacas las categorias
  for (const actividad of actividades) {
    // De cada actividad me quedo con la categoria
    cat = actividad.categoria;
    if (!estaYa(cat)) {
      listaCategorias.push(cat);
    }
  }

  let option = document.createElement("option");
  option.value = "todas";
  option.text = "TODAS";
  select.appendChild(option);

  // Crear el resto opciones
  for (const cat of listaCategorias) {
    option = this.document.createElement("option");
    option.value = cat;
    option.text = cat;

    // Lo añado al select
    select.appendChild(option);
  }

  // Añadir la interacitvidad al select

  select.addEventListener("change", function () {
    // Limpiamos tarjetas
    listaActividades.textContent = "";

    // Nos quedamos con la categoria seleccionada
    let categoriaSeleccionada = select.value;

    if (categoriaSeleccionada == "todas") {
      pintarTarjetas(actividades);
    } else {
      // Nos construimos un array con las actividades que pertenezcan solo a esa categoria filtrada
      function filtro(act) {
        if (categoriaSeleccionada == act.categoria) {
          return true;
        }
      }
      let actividadesFiltradas = actividades.filter(filtro);

      pintarTarjetas(actividadesFiltradas);
    }
  });

  btnPlazas.addEventListener("click", function () {
    // LImpiamos tarjetas
    listaActividades.textContent = "";

    if (btnPlazas.textContent == "Mostrar solo con plazas") {
      // Filtrar aquellas actividades que tienen plazas mayor que cero
      function filtroPlaza(act) {
        if (act.plazas > 0) {
          return true;
        }
      }

      let actividadesFiltradas = actividades.filter(filtroPlaza);

      btnPlazas.textContent = "Mostrar todas";

      pintarTarjetas(actividadesFiltradas);
    } else {
      btnPlazas.textContent = "Mostrar solo con plazas";
      pintarTarjetas(actividades);
    }
  });
});
