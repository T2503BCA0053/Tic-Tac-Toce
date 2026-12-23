"use strict";
const winConditions = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function resultOf(board) {
  const line = winConditions.find(([a,b,c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
  if (line) return { winner: board[line[0]], line };
  if (board.every(Boolean)) return { winner: null, line: [] };
  return null;
}
function createGame() {
  let board = Array(9).fill(""), currentPlayer = "X", result = null;
  return {
    move(index) {
      if (!Number.isInteger(index) || index < 0 || index > 8 || board[index] || result) return false;
      board[index] = currentPlayer;
      result = resultOf(board);
      if (!result) currentPlayer = currentPlayer === "X" ? "O" : "X";
      return true;
    },
    reset() { board = Array(9).fill(""); currentPlayer = "X"; result = null; },
    state() { return { board: board.slice(), currentPlayer, result: result ? {winner:result.winner,line:result.line.slice()} : null }; }
  };
}
if (typeof module !== "undefined") module.exports = { createGame, resultOf };
if (typeof document !== "undefined") {
  const game = createGame();
  const container = document.getElementById("game");
  const status = document.getElementById("status");
  const restart = document.getElementById("restart");
  const newGame = document.getElementById("new-game");
  const cells = Array.from({length:9}, (_, index) => {
    const cell = document.createElement("button");
    cell.type = "button";
    cell.className = "cell";
    cell.addEventListener("click", () => { if (game.move(index)) render(); });
    container.appendChild(cell);
    return cell;
  });
  function render() {
    const { board, currentPlayer, result } = game.state();
    cells.forEach((cell, i) => {
      cell.textContent = board[i];
      cell.dataset.mark = board[i];
      cell.dataset.win = String(Boolean(result && result.line.includes(i)));
      cell.setAttribute("aria-label", `Row ${Math.floor(i/3)+1}, column ${i%3+1}: ${board[i] || "empty"}`);
      cell.setAttribute("aria-disabled", String(Boolean(board[i] || result)));
    });
    status.textContent = result ? (result.winner ? `Player ${result.winner} wins!` : "It's a draw!") : `Player ${currentPlayer}'s turn`;
    newGame.hidden = !result;
  }
  function reset() { game.reset(); render(); cells[0].focus(); }
  restart.addEventListener("click", reset);
  newGame.addEventListener("click", reset);
  render();
}
