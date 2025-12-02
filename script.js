const board = document.getElementById("board");
    const statusText = document.getElementById("status");
    const playerScoreEl = document.getElementById("playerScore");
    const botScoreEl = document.getElementById("botScore");
    let playerScore = 0;
    let botScore = 0;
    let cells = [];
    let currentPlayer = "x";
    let isGameOver = false;

    const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

function createBoard() {
  board.innerHTML = "";
  cells = [];
  isGameOver = false;
  currentPlayer = "x";
  statusText.textContent = "Your Turn";

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.addEventListener("click", () => makeMove(i));
    board.appendChild(cell);
    cells.push("");
  }
}

function makeMove(index) {
  if (cells[index] !== "" || isGameOver) return;
  cells[index] = currentPlayer;
  updateBoard();
  if (checkWin(currentPlayer)) {
    statusText.textContent = currentPlayer === "x" ? "You Win!" : "Bot Wins!";
    isGameOver = true;
    updateScore(currentPlayer);
    return;
  }

  if (cells.every(cell => cell !== "")) {
    statusText.textContent = "Draw!";
    isGameOver = true;
    return;
  }

  currentPlayer = currentPlayer === "x" ? "o" : "x";
  statusText.textContent = currentPlayer === "x" ? "Your Turn" : "Bot Thinking...";

  if (currentPlayer === "o") {
    setTimeout(botMove, 500);
  }
}

function updateBoard() {
  board.childNodes.forEach((cell, i) => {
    cell.textContent = cells[i] === "" ? "" : cells[i].toUpperCase();
    cell.className = `cell ${cells[i]}`;
  });
}

function checkWin(player) {
  return winningCombinations.some(comb =>
    comb.every(i => cells[i] === player)
  );
}

function updateScore(player) {
  if (player === "x") {
    playerScore++;
    playerScoreEl.textContent = playerScore;
  } else {
    botScore++;
    botScoreEl.textContent = botScore;
  }
}

function botMove() {
  let bestScore = -Infinity;
  let move;

  for (let i = 0; i < 9; i++) {
    if (cells[i] === "") {
      cells[i] = "o";
      let score = minimax(cells, 0, false);
      cells[i] = "";
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  makeMove(move);
}

function minimax(boardState, depth, isMaximizing) {
  if (checkWin("o")) return 10 - depth;
  if (checkWin("x")) return depth - 10;
  if (boardState.every(cell => cell !== "")) return 0;

  if (isMaximizing) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (boardState[i] === "") {
        boardState[i] = "o";
        let score = minimax(boardState, depth + 1, false);
        boardState[i] = "";
        best = Math.max(score, best);
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (boardState[i] === "") {
        boardState[i] = "x";
        let score = minimax(boardState, depth + 1, true);
        boardState[i] = "";
        best = Math.min(score, best);
      }
    }
    return best;
  }
}

document.getElementById("resetBtn").addEventListener("click", createBoard);
document.getElementById("rulesBtn").addEventListener("click", () => {
  alert("Tic Tac Toe Rules:\n\n- Player goes first as O\n- Bot is X\n- First to align 3 wins\n- Game resets with Reset button\n- Bot now plays perfectly using minimax AI");
});

createBoard();