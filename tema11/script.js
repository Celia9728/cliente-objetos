window.addEventListener("DOMContentLoaded", function () {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(function (response) {
      return response.json();
    })
    .then(function (datos) {
      if (datos.length != 0) {
        // Hay datos
        let ul = document.createElement("ul");
        document.body.appendChild(ul);
        let li;
        for (const usuario of datos) {
          // En usuario tengo un objeto
          console.log(usuario.name + ", " + usuario.email);
          li = document.createElement("li");
          li.textContent =
            "Nombre: " +
            usuario.name +
            ", Email: " +
            usuario.email +
            ", Ciudad: " +
            usuario.address.city;

          ul.appendChild(li);
        }
      }
    })
    .catch(function (error) {
      console.log("Error: " + error);
    });

  /* fetch("https://noexiste.com")
    .then(function (response) {
      console.log(response);
      console.log(response.status);
    })
    .catch(function (error) {
      console.log("Error: " + error);
    });*/

  let nombre = "Leanne Graham";
  fetch("https://jsonplaceholder.typicode.com/users?name=" + nombre)
    .then(function (response) {
      return response.json();
    })
    .then(function (datos) {
      console.log(datos);
    })
    .catch(function (error) {
      console.log("Error: " + error);
    });

    
});
