let userNumbers = [];
let cpuNumbers = [];

// Creamos dos arrays vacías y le generamos números randoms.
if (userNumbers.length <= 0 || cpuNumbers.length <= 0) {
  for (let i = 0; i < 15; i++) {
    let randomNumber = Math.floor(Math.random() * 90) + 1;
    let randomNumber2 = Math.floor(Math.random() * 90) + 1;
    userNumbers.push(randomNumber);
    cpuNumbers.push(randomNumber2);
  }
}

// Función para asignar los números aleatorios a los cartones
function renderNumbers(arr, containerId) {
  let numberInCard = document.getElementById(`${containerId}`);
  numberInCard.innerHTML = "";
  for (let number of arr) {
    numberInCard.innerHTML += `<div class="bingoCells">${number}</div>`;
  }
}
let panel = []; // Iniciamos el array donde guardaremos los números que nos saldrán

function start() {
  let randomNumber = Math.floor(Math.random() * 90) + 1;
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
  checkNumbers(userNumbers, panel, "bingoNumbersPlayer");
  checkNumbers(cpuNumbers, panel, "bingoNumbersCpu");
}

function checkNumbers(arr1, arr2, containerId) {
  let numberInCard = document.getElementById(`${containerId}`);
  numberInCard.innerHTML = "";
  for (let element of arr1) {
    if (arr2.includes(element)) {
      numberInCard.innerHTML += `<div class="bingoCells" style="background: green; font-weight: bold;">${element}</div>`;
    } else {
      numberInCard.innerHTML += `<div class="bingoCells">${element}</div>`;
    }
  }
}

// --- INICIALIZACIÓN ---
window.onload = function () {
  renderNumbers(userNumbers, "bingoNumbersPlayer");
  renderNumbers(cpuNumbers, "bingoNumbersCpu");
};
