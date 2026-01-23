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

// Generamos un número random y lo añadimos al panel
function generateRandom() {
  let randomNumber = Math.floor(Math.random() * 90);
  console.log(randomNumber);
  return randomNumber;
}
