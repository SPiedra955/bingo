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
  showRandomNumber.innerHTML = `<div class="square">${randomNumber}</div>`;

  // Vaciamos el id panel para que cada vez que lo llamemos lo sobrescribamos
  let panelDiv = document.getElementById("panel");
  panelDiv.innerHTML = "";
  for (let element of panel) {
    panelDiv.innerHTML += `<div class="bingoCells">${element}</div>`;
  }
  checkNumbers(userNumbers, panel, "bingoNumbersPlayer");
  checkNumbers(cpuNumbers, panel, "bingoNumbersCpu");
  whoWins(userNumbers, panel, "Player");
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
    modalContent.innerHTML = `<div class="modalStyle">Congrats ${whoWins} wins!<button onclick="location.reload();">Restart</button></div>`;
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

function launchConfetti() {
  // Función auto ejecutable
  (function () {
    // Primera llamada a la función `confetti`
    confetti({
      particleCount: 120, // Cantidad de partículas de confetti generadas
      angle: 60, // Ángulo en grados hacia donde se dispersará el confetti
      spread: 100, // Amplitud del área de dispersión del confetti
      origin: { x: 0.5, y: 0.5 }, // Punto de origen: centro de la pantalla (50% x, 50% y)
      colors: ["#ff6f61", "#4a90e2", "#50c878"], // Colores del confetti (rojo, azul y verde)
    });

    // Segunda llamada a la función `confetti` con ajustes similares
    confetti({
      particleCount: 120, // Misma cantidad de partículas
      angle: 120, // Ángulo en grados hacia el lado opuesto (dirección inversa)
      spread: 100, // Misma amplitud del área de dispersión
      origin: { x: 0.5, y: 0.5 }, // Mismo punto de origen: centro de la pantalla
      colors: ["#ff6f61", "#4a90e2", "#50c878"], // Misma combinación de colores
    });
  })();
}

// --- INICIALIZACIÓN ---
window.onload = function () {
  renderNumbers(userNumbers, "bingoNumbersPlayer");
  renderNumbers(cpuNumbers, "bingoNumbersCpu");
  launchConfetti();
};
