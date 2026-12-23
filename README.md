# Tic Tac Toe

A responsive, keyboard-friendly, two-player browser game with all eight win patterns, draw detection and clear replay controls.

## Run
Open `index.html` in a browser or serve the repository with `python -m http.server 8000`. No dependencies or API keys.

## Controls
Select an empty square to alternate X and O. A winning line is highlighted. Restart or Play again starts a fresh game; the game locks after a win or draw. Native buttons also support Tab, Enter and Space.

## Test
Run `node --test tests/game.test.js` (Node 18+). Tests cover every win pattern for X and O, invalid moves, a draw, a win, reset and state isolation.

## Changes
The earlier HTML was stored inside README.md and wasn't directly playable. The game is now separated into `index.html`, `style.css` and `game.js`. Keyboard controls, focus, reduced-motion support and an inline result remove the hidden overlay issue. The existing two-player concept is retained. No live changes were made.

**Portfolio description:** Accessible local multiplayer Tic Tac Toe featuring independent game-state logic, responsive styling, win detection and automated tests.

Run all state and simulated entrypoint tests using `node --test tests/*.test.js`. See QA.md.
