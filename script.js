// A simple fixed "easy" Sudoku puzzle and its solution. [web:2]
const puzzle = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

const solution = [
  [5, 3, 4, 6, 7, 8, 9, 1, 2],
  [6, 7, 2, 1, 9, 5, 3, 4, 8],
  [1, 9, 8, 3, 4, 2, 5, 6, 7],
  [8, 5, 9, 7, 6, 1, 4, 2, 3],
  [4, 2, 6, 8, 5, 3, 7, 9, 1],
  [7, 1, 3, 9, 2, 4, 8, 5, 6],
  [9, 6, 1, 5, 3, 7, 2, 8, 4],
  [2, 8, 7, 4, 1, 9, 6, 3, 5],
  [3, 4, 5, 2, 8, 6, 1, 7, 9]
];

const gridElement = document.getElementById("sudoku-grid");
const messageElement = document.getElementById("message");
const newGameBtn = document.getElementById("new-game");
const checkBtn = document.getElementById("check");
const clearBtn = document.getElementById("clear");

function createGrid() {
  gridElement.innerHTML = "";
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cellDiv = document.createElement("div");
      cellDiv.classList.add("cell");

      if (r % 3 === 0) cellDiv.classList.add("bold-top");
      if (c % 3 === 0) cellDiv.classList.add("bold-left");
      if (c === 8) cellDiv.classList.add("bold-right");
      if (r === 8) cellDiv.classList.add("bold-bottom");

      const input = document.createElement("input");
      input.maxLength = 1;
      input.dataset.row = r;
      input.dataset.col = c;

      if (puzzle[r][c] !== 0) {
        input.value = puzzle[r][c];
        input.disabled = true;
        input.style.background = "#eee";
        input.style.fontWeight = "bold";
      } else {
        input.value = "";
      }

      input.addEventListener("input", () => {
        input.value = input.value.replace(/[^1-9]/g, "");
        messageElement.textContent = "";
      });

      cellDiv.appendChild(input);
      gridElement.appendChild(cellDiv);
    }
  }
}

function clearGrid() {
  const inputs = gridElement.querySelectorAll("input");
  inputs.forEach(input => {
    if (!input.disabled) input.value = "";
  });
  messageElement.textContent = "";
}

function checkSolution() {
  const inputs = gridElement.querySelectorAll("input");
  let correct = true;
  for (let input of inputs) {
    const r = parseInt(input.dataset.row, 10);
    const c = parseInt(input.dataset.col, 10);
    const val = input.value ? parseInt(input.value, 10) : 0;

    if (val === 0) {
      messageElement.textContent = "Fill all cells first.";
      messageElement.style.color = "orange";
      return;
    }

    if (val !== solution[r][c]) {
      correct = false;
      input.style.color = "red";
    } else {
      input.style.color = "black";
    }
  }

  if (correct) {
    messageElement.textContent = "Congratulations! You solved it!";
    messageElement.style.color = "green";
  } else {
    messageElement.textContent = "Some numbers are incorrect.";
    messageElement.style.color = "red";
  }
}

newGameBtn.addEventListener("click", () => {
  createGrid();
  messageElement.textContent = "New game loaded.";
  messageElement.style.color = "black";
});

checkBtn.addEventListener("click", checkSolution);
clearBtn.addEventListener("click", clearGrid);

// Init
createGrid();