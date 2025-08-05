const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("reset");
const darkModeBtn = document.getElementById("dark-mode");
const playerModeBtn = document.getElementById("player-mode");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
let isSinglePlayer = false;

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function handleClick(e) {
  const index = e.target.dataset.index;
  if (board[index] !== "" || !gameActive) return;

  makeMove(index, currentPlayer);

  if (isSinglePlayer && gameActive) {
    const bestMove = getBestMove();
    if (bestMove !== -1) {
      setTimeout(() => makeMove(bestMove, "O"), 300); // delay for realism
    }
  }
}

function makeMove(index, player) {
  board[index] = player;
  cells[index].textContent = player;

  if (checkWinner(player)) {
    statusText.textContent = `Player ${player} Wins! 🎉`;
    gameActive = false;
    return;
  }

  if (board.every(cell => cell !== "")) {
    statusText.textContent = "It's a Draw!";
    gameActive = false;
    return;
  }

  currentPlayer = player === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner(player) {
  return winConditions.some(cond => {
    return cond.every(index => board[index] === player);
  });
}

function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  cells.forEach(cell => cell.textContent = "");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  document.body.classList.toggle("light-mode");
  darkModeBtn.textContent = document.body.classList.contains("dark-mode")
    ? "Switch to Light Mode ☀️"
    : "Switch to Dark Mode 🌙";
}

function togglePlayerMode() {
  isSinglePlayer = !isSinglePlayer;
  playerModeBtn.textContent = isSinglePlayer
    ? "Switch to 2 Player Mode 👥"
    : "Switch to 1 Player Mode 🎮";
  resetGame();
}

function getBestMove() {
  let bestScore = -Infinity;
  let move = -1;
  board.forEach((cell, index) => {
    if (cell === "") {
      board[index] = "O";
      let score = minimax(board, 0, false);
      board[index] = "";
      if (score > bestScore) {
        bestScore = score;
        move = index;
      }
    }
  });
  return move;
}

function minimax(newBoard, depth, isMaximizing) {
  if (checkWinner("O")) return 10 - depth;
  if (checkWinner("X")) return depth - 10;
  if (newBoard.every(cell => cell !== "")) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    newBoard.forEach((cell, index) => {
      if (cell === "") {
        newBoard[index] = "O";
        let score = minimax(newBoard, depth + 1, false);
        newBoard[index] = "";
        bestScore = Math.max(score, bestScore);
      }
    });
    return bestScore;
  } else {
    let bestScore = Infinity;
    newBoard.forEach((cell, index) => {
      if (cell === "") {
        newBoard[index] = "X";
        let score = minimax(newBoard, depth + 1, true);
        newBoard[index] = "";
        bestScore = Math.min(score, bestScore);
      }
    });
    return bestScore;
  }
}

cells.forEach(cell => cell.addEventListener("click", handleClick));
resetBtn.addEventListener("click", resetGame);
darkModeBtn.addEventListener("click", toggleDarkMode);
playerModeBtn.addEventListener("click", togglePlayerMode);
