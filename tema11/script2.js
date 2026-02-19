window.addEventListener("DOMContentLoaded", function () {
  // Definir un nuevo usuario
  let usuario = {
    name: "Ana",
    email: "ana@gmail.com",
  };

  fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(usuario),
  })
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
