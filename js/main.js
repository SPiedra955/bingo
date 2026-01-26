// Función para generar números randoms únicos
function generateUniqueNumbers(elements) {
  let randomNumber;
  let uniqueElements = [];
  while (uniqueElements.length < elements) {
    randomNumber = Math.floor(Math.random() * 90) + 1;
    if (!uniqueElements.includes(randomNumber)) {
      uniqueElements.push(randomNumber);
    }
  }
  return uniqueElements;
}
let userNumbers = generateUniqueNumbers(15);
let cpuNumbers = generateUniqueNumbers(15);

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

function openModal(whoWins) {
  // Variables para seleccionar el modal y su contenido
  let modal = document.getElementById("myModal");

  // Seleccionamos el <span> que cierra el modal
  let span = document.getElementsByClassName("close")[0];

  // Función auto ejecutable
  (function () {
    let modalContent = document.getElementById("modalContent");
    modalContent.innerHTML = `<div class="modalStyle">Congrats ${whoWins} wins!</div>`;
    modal.style.display = "block";
  })();

  // al clickar <span> (x), se cierra el modal
  span.onclick = function () {
    modal.style.display = "none";
  };

  // Cuando el usuario clicka cierra el modal
  window.onclick = function (event) {
    if (event.target == modal) {
      modal.style.display = "none";
    }
  };
}

function whoWins(playerArray, panelArray, player) {
  let counter = 0;
  for (let number of panelArray) {
    if (playerArray.includes(number)) {
      counter++;
      if (counter === 15) {
        openModal(player);
        return;
      }
    }
  }
}

// --- INICIALIZACIÓN ---
window.onload = function () {
  renderNumbers(userNumbers, "bingoNumbersPlayer");
  renderNumbers(cpuNumbers, "bingoNumbersCpu");
};
