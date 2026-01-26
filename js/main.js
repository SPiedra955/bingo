let userNumbers = [];
let cpuNumbers = [];

// Creamos dos arrays vacías y le generamos números randoms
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
  let randomNumber;
  let showRandomNumber = document.getElementById("btn");
  showRandomNumber.innerHTML = "";

  if (panel.length === 90) return;

  do {
    randomNumber = Math.floor(Math.random() * 90) + 1;
  } while (panel.includes(randomNumber));

  panel.push(randomNumber);
  showRandomNumber.innerHTML = randomNumber;

  // Vaciamos el id panel para que cada vez que lo llamemos lo sobrescribamos
  let panelDiv = document.getElementById("panel");
  panelDiv.innerHTML = "";
  for (let element of panel) {
    panelDiv.innerHTML += `<div class="bingoCells">${element}</div>`;
  }
  checkNumbers(userNumbers, panel, "bingoNumbersPlayer");
  checkNumbers(cpuNumbers, panel, "bingoNumbersCpu");
  whoWins(userNumbers, panel, "Player 1");
  whoWins(cpuNumbers, panel, "CPU");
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

function whoWins(playerArray, panelArray, player) {
  let counter = 0;
  for (let number of panelArray) {
    if (playerArray.includes(number)) {
      counter += 1;
    }
  }
  if (counter === 15) {
    window.alert(`Ha ganado ${player}`);
  }
}

// --- INICIALIZACIÓN ---
window.onload = function () {
  renderNumbers(userNumbers, "bingoNumbersPlayer");
  renderNumbers(cpuNumbers, "bingoNumbersCpu");
};
