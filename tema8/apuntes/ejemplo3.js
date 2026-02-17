window.onload = function () {
  document.getElementById("btn").onclick = function () {
    // let inputs = document.querySelectorAll("input")
    // let inputs = document.getElementsByName("language");
    // let inputs = document.querySelectorAll("input[name=language]");

    let inputs = document.querySelectorAll("input[name=language]:checked");

    for (let i = 0; i < inputs.length; i++) {
      console.log(inputs[i].value);
    }
  };
};
