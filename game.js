let unlocked = 1;
const totalLevels = 10;
let currentLevel = 1;

let timerInterval;
let timeElapsed = 0;
let moves = 0;

function loadLevels() {
  const L = document.getElementById("levels");
  L.innerHTML = "";

  for (let i = 1; i <= totalLevels; i++) {
    let d = document.createElement("div");
    d.className = "level" + (i > unlocked ? " locked" : "");
    d.textContent = "Level " + i;

    if (i <= unlocked) {
      d.onclick = () => startGame(i);
    }

    L.appendChild(d);
  }
}

function startTimer() {
  clearInterval(timerInterval);
  timeElapsed = 0;
  document.getElementById("timer").textContent = `Time: 0s`;

  timerInterval = setInterval(() => {
    timeElapsed++;
    document.getElementById("timer").textContent = `Time: ${timeElapsed}s`;
  }, 1000);
}

function startGame(level) {
  currentLevel = level;

  document.getElementById("levels").style.display = "none";
  document.getElementById("game").style.display = "block";
  document.getElementById("levelTitle").textContent = "Level " + level;

  moves = 0;
  document.getElementById("moves").textContent = `Moves: 0`;

  startTimer();

  const fruits = ["🍎", "🍌", "🍒", "🍑", "🍇", "🍉", "🥝", "🍍"];
  let picks = fruits.slice(0, level + 1);
  let cards = [...picks, ...picks];
  cards.sort(() => Math.random() - 0.5);

  const grid = document.getElementById("grid");
  grid.innerHTML = "";

  let flippedCards = [];
  let matchedCards = [];
  let canFlip = true;

  function createCard(fruit) {
    const card = document.createElement("div");
    card.classList.add("card");
    card.dataset.fruit = fruit;
    card.textContent = "?";
    card.addEventListener("click", flipCard);
    return card;
  }

  function flipCard() {
    if (!canFlip ||
      flippedCards.length >= 2 ||
      this.classList.contains("flipped") ||
      matchedCards.includes(this)) {
      return;
    }

    this.classList.add("flipped");
    this.textContent = this.dataset.fruit;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
      moves++;
      document.getElementById("moves").textContent = `Moves: ${moves}`;
      checkMatch();
    }
  }

  function checkMatch() {
    canFlip = false;

    setTimeout(() => {
      const [card1, card2] = flippedCards;

      if (card1.dataset.fruit === card2.dataset.fruit) {
        matchedCards.push(card1, card2);

        if (matchedCards.length === cards.length) {
          clearInterval(timerInterval);
          setTimeout(() => {
            confetti();
            alert(`🎉 Congratulations! You finished Level ${level}\nMoves: ${moves}\nTime: ${timeElapsed}s`);
          }, 100);

          unlocked = Math.min(unlocked + 1, totalLevels);
        }
      } else {
        card1.classList.remove("flipped");
        card2.classList.remove("flipped");
        card1.textContent = "?";
        card2.textContent = "?";
      }

      flippedCards = [];
      canFlip = true;
    }, 900);
  }

  cards.forEach(fruit => {
    grid.appendChild(createCard(fruit));
  });
}

// MENU / NEXT / PREV
menuBtn.onclick = () => {
  document.getElementById("game").style.display = "none";
  document.getElementById("levels").style.display = "grid";
  clearInterval(timerInterval);
  loadLevels();
};

nextBtn.onclick = () => {
  if (currentLevel < unlocked) {
    startGame(currentLevel + 1);
  }
};

prevBtn.onclick = () => {
  if (currentLevel > 1) {
    startGame(currentLevel - 1);
  }
};

loadLevels();
