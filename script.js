const gridElement = document.getElementById('grid');
const messageElement = document.getElementById('message');
const creditsElement = document.getElementById('credits');
const newGameButton = document.getElementById('new-game');

let credits = 1000;
let gridSize = 5; // 5x5
let mineCount = 5;
let minePositions = new Set();
let revealedCells = new Set();
let gameOver = false;

function startGame() {
  gameOver = false;
  revealedCells.clear();
  minePositions.clear();
  messageElement.textContent = '';
  gridElement.innerHTML = '';

  // place mines randomly
  while (minePositions.size < mineCount) {
    minePositions.add(Math.floor(Math.random() * gridSize * gridSize));
  }

  // create cells
  for (let i = 0; i < gridSize * gridSize; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', () => clickCell(i, cell));
    gridElement.appendChild(cell);
  }
}

function clickCell(index, cell) {
  if (gameOver || revealedCells.has(index)) return;
  
  revealedCells.add(index);
  cell.classList.add('revealed');
  
  if (minePositions.has(index)) {
    cell.classList.add('mine');
    cell.textContent = '💣';
    endGame(false);
  } else {
    cell.classList.add('safe');
    cell.textContent = '💎';
    credits += 10;
    updateCredits();
    if (revealedCells.size === (gridSize * gridSize - mineCount)) {
      endGame(true);
    }
  }
}

function endGame(win) {
  gameOver = true;
  if (!win) {
    messageElement.textContent = '💥 Boom! You hit a mine!';
    credits -= 50;
    updateCredits();
    revealMines();
  } else {
    messageElement.textContent = '🎉 You cleared the field!';
  }
}

function revealMines() {
  document.querySelectorAll('.cell').forEach(cell => {
    const idx = Number(cell.dataset.index);
    if (minePositions.has(idx)) {
      cell.classList.add('mine', 'revealed');
      cell.textContent = '💣';
    }
  });
}

function updateCredits() {
  creditsElement.textContent = credits;
}

newGameButton.addEventListener('click', startGame);

// start first game
startGame();
