"use strict";

var board = Array(9).fill(null);
var current = "X";
var gameOver = false;
var status = document.getElementById("status");
var cells = Array.from(document.querySelectorAll(".cell"));
var restartButton = document.getElementById("restart");

var LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function winnerLine(b) {
  for (var i = 0; i < LINES.length; i++) {
    var line = LINES[i];
    if (b[line[0]] && b[line[0]] === b[line[1]] && b[line[0]] === b[line[2]]) {
      return line;
    }
  }
  return null;
}

function updateStatus() {
  var line = winnerLine(board);
  if (line) {
    status.textContent = board[line[0]] + " wins!";
    line.forEach(function (i) { cells[i].classList.add("win"); });
    gameOver = true;
  } else if (board.every(Boolean)) {
    status.textContent = "It's a draw!";
    gameOver = true;
  } else {
    status.textContent = current + "'s turn";
  }
}

cells.forEach(function (cell) {
  cell.addEventListener("click", function () {
    var index = Number(cell.dataset.index);
    if (gameOver || board[index]) {
      return;
    }
    board[index] = current;
    cell.textContent = current;
    cell.classList.add("taken");
    current = current === "X" ? "O" : "X";
    updateStatus();
  });
});

restartButton.addEventListener("click", function () {
  board = Array(9).fill(null);
  current = "X";
  gameOver = false;
  cells.forEach(function (cell) {
    cell.textContent = "";
    cell.classList.remove("taken", "win");
  });
  updateStatus();
});

updateStatus();
