window.onload = function () {
  let userNumbers = [];
  let cpuNumbers = [];

  // Creamos dos arrays vacías y le generamos números randoms.
  if (userNumbers.length <= 0 || cpuNumbers.length <= 0) {
    for (let i = 0; i < 15; i++) {
      let randomNumber = Math.floor(Math.random() * 90);
      let randomNumber2 = Math.floor(Math.random() * 90);
      userNumbers.push(randomNumber);
      cpuNumbers.push(randomNumber2);
    }
  }

  // Función para asignar los números aleatorios a los cartones
  function renderNumbers(arr, containerId) {
    for (let number of arr) {
      document.getElementById(`${containerId}`).innerHTML +=
        `<div class="bingoCells">${number}</div>`;
    }
  }
  renderNumbers(userNumbers, "bingoNumbersPlayer");
  renderNumbers(cpuNumbers, "bingoNumbersCpu");
};

// Iniciamos el array donde guardaremos los números que nos saldrán
let panel = [];

function start() {
  let randomNumber = Math.floor(Math.random() * 90);
  if (!panel.includes(randomNumber)) {
    // Comprobramos que no este el número dentro del array y lo añadimos
    panel.push(randomNumber);
  }
  // Vaciamos el id panel para que cada vez que lo llamemos lo sobrescribamos
  let panelDiv = document.getElementById("panel");
  panelDiv.innerHTML = "";
  for (let element of panel) {
    panelDiv.innerHTML += `<div class="bingoCells">${element}</div>`;
  }
  return panel;
}
