const board = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const clearBtn = document.getElementById("clear");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraws = document.getElementById("score-draws");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let currentPlayer = "X";
let cells = Array(9).fill("");
let scores = { X: 0, O: 0, draws: 0 };
let gameOver = false;

function renderBoard() {
  board.innerHTML = "";
  cells.forEach((value, index) => {
    const button = document.createElement("button");
    button.className = "cell";
    button.type = "button";
    button.textContent = value;
    button.disabled = value !== "" || gameOver;
    button.setAttribute("role", "gridcell");
    button.setAttribute("aria-label", `Cell ${index + 1}`);
    button.addEventListener("click", () => handleMove(index));
    board.appendChild(button);
  });
}

function updateStatus(message) {
  statusEl.textContent = message;
}

function handleMove(index) {
  if (cells[index] !== "" || gameOver) {
    return;
  }

  cells[index] = currentPlayer;
  const winner = checkWinner();

  if (winner) {
    scores[winner] += 1;
    updateScores();
    updateStatus(`${winner} wins this round`);
    gameOver = true;
  } else if (cells.every((cell) => cell !== "")) {
    scores.draws += 1;
    updateScores();
    updateStatus("Round ends in a draw");
    gameOver = true;
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus(`${currentPlayer} to move`);
  }

  renderBoard();
}

function checkWinner() {
  for (const [a, b, c] of winningLines) {
    if (cells[a] && cells[a] === cells[b] && cells[a] === cells[c]) {
      return cells[a];
    }
  }
  return null;
}

function updateScores() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraws.textContent = scores.draws;
}

function resetGame() {
  cells = Array(9).fill("");
  gameOver = false;
  currentPlayer = "X";
  updateStatus("X to move");
  renderBoard();
}

function clearScore() {
  scores = { X: 0, O: 0, draws: 0 };
  updateScores();
  resetGame();
}

resetBtn.addEventListener("click", resetGame);
clearBtn.addEventListener("click", clearScore);

updateScores();
renderBoard();
