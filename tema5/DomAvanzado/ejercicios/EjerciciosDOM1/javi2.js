window.onload = function () {
    //Quiero añadir un parrafo

    //Paso 1: Crear el nodo/elemento
    
    let parrafo = document.createElement("p");
    
    //Paso 2: Añadir atributos si es necesario

    parrafo.setAttribute("align","center");

    //Paso 3: Crear el nodo texto

    //let texto = document.createTextNode ("Este parrafo no existia antes");

    //Paso 4: Añadirle al elemento el texto (hijo)

    //parrafo.appendChild (texto);

    //Paso 5: colocar el nodo

    // a) Colocarlo dentro del div capa

    let capa = document.getElementById ("capa");
    capa.appendChild (parrafo);

    // b) Colocarlo dentro del div pie

    //let pie = document.getElementById ("pie");
    //pie.appendChild (parrafo);

    // c) Colocarlo en el body tras los divs

    document.body.appendChild (parrafo);

    // d) Colocarlo en el body pero antes del div pie
    
    let pie = document.getElementById("pie");
    document.body.insertBefore (parrafo, pie);

    //Rellenar lista ul
    
    let contador = 1;
    function anadirElementos (){

   
    //Paso 1: Crear el elemento o nodo

    let li = document.createElement ("li");

    //Paso 2: Atributos no hace falta

    //Paso 3:

    let texto = document.createTextNode ("Nueva tarea "+contador);
    contador ++;

    //Paso 4: Añadir el texto al li

    li.appendChild (texto);

    //Paso 5: Colocar el li dentro de la lita ul

    let lista = document.getElementById("lista");
    lista.appendChild (li);

     }

     window.anadirElementos = anadirElementos;

}