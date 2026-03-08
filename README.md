<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tic Tac Toe</title>
  <style>
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      font-family: Arial, sans-serif;
    }

    body {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #ff9966, #ff5e62, #36d1dc, #5b86e5);
      background-size: 400% 400%;
      animation: gradientBG 10s ease infinite;
      color: #fff;
      overflow: hidden;
    }

    @keyframes gradientBG {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }

    h1 {
      margin-bottom: 15px;
      text-align: center;
      text-shadow: 2px 2px 6px rgba(0,0,0,0.3);
    }

    #game {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      width: 90vw;
      max-width: 400px;
      margin-bottom: 20px;
    }

    .cell {
      width: 100%;
      aspect-ratio: 1 / 1;
      background: rgba(255, 255, 255, 0.1);
      border-radius: 12px;
      font-size: 2.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: background 0.3s, transform 0.2s;
    }

    .cell:hover {
      background: rgba(255, 255, 255, 0.2);
      transform: scale(1.05);
    }

    #status {
      margin: 10px 0;
      font-size: 1.2rem;
      text-align: center;
    }

    button {
      background: #fff;
      color: #333;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      font-size: 1rem;
      cursor: pointer;
      transition: transform 0.2s, background 0.3s;
    }

    button:hover {
      background: #eee;
      transform: scale(1.05);
    }

    /* Result Screen Overlay */
    #resultScreen {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.8);
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      visibility: hidden;
      opacity: 0;
      transition: opacity 0.5s, visibility 0.5s;
    }

    #resultScreen.show {
      visibility: visible;
      opacity: 1;
    }

    #resultMessage {
      font-size: 2rem;
      margin-bottom: 20px;
      text-align: center;
    }

    @media (max-width: 600px) {
      h1 { font-size: 1.8rem; }
      .cell { font-size: 2rem; }
      #status { font-size: 1rem; }
      #resultMessage { font-size: 1.5rem; }
    }
  </style>
</head>
<body>
  <h1>Tic Tac Toe</h1>
  <div id="game"></div>
  <div id="status">Player X's turn</div>
  <button onclick="restartGame()">Restart</button>

  <!-- Result Screen -->
  <div id="resultScreen">
    <div id="resultMessage"></div>
    <button onclick="newGame()">New Game</button>
  </div>

  <script>
    const gameBoard = document.getElementById("game");
    const statusText = document.getElementById("status");
    const resultScreen = document.getElementById("resultScreen");
    const resultMessage = document.getElementById("resultMessage");

    let currentPlayer = "X";
    let board = Array(9).fill("");

    const winConditions = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
    ];

    // Create cells
    board.forEach((_, i) => {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.index = i;
      cell.addEventListener("click", handleClick);
      gameBoard.appendChild(cell);
    });

    function handleClick(e) {
      const index = e.target.dataset.index;

      if (board[index] !== "" || checkWinner()) return;

      board[index] = currentPlayer;
      e.target.textContent = currentPlayer;

      if (checkWinner()) {
        showResult(`🎉 Player ${currentPlayer} Wins!`);
      } else if (board.every(cell => cell !== "")) {
        showResult("It's a Draw! 😮");
      } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.textContent = `Player ${currentPlayer}'s turn`;
      }
    }

    function checkWinner() {
      return winConditions.some(combination => {
        return combination.every(index => board[index] === currentPlayer);
      });
    }

    function showResult(message) {
      resultMessage.textContent = message;
      resultScreen.classList.add("show");
    }

    function restartGame() {
      board.fill("");
      currentPlayer = "X";
      document.querySelectorAll(".cell").forEach(cell => cell.textContent = "");
      statusText.textContent = "Player X's turn";
    }

    function newGame() {
      restartGame();
      resultScreen.classList.remove("show");
    }
  </script>
</body>
</html>
