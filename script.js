const cards = document.querySelectorAll(".card");
const timerEl = document.getElementById("timer");
const movesEl = document.getElementById("moves");
const scoreEl = document.getElementById("score");

const resultCard = document.getElementById("resultCard");
const resultMessage = document.getElementById("resultMessage");
const finalStats = document.getElementById("finalStats");

let matched = 0;
let cardOne, cardTwo;
let disableDeck = false;
let moves = 0;
let timer;
let seconds = 0;
let gameStarted = false;

// Configurable limits
const MAX_MOVES = 25;   // 🔹 max allowed moves
const TIME_LIMIT = 100;  // 🔹 time limit in seconds

// Start timer once when first card is flipped
function startTimer() {
    timer = setInterval(() => {
        seconds++;
        let remaining = TIME_LIMIT - seconds;
        if (remaining >= 0) {
            timerEl.textContent = `Time: ${remaining}s`;
        }

        if (remaining <= 0) {
            stopTimer();
            gameOver("⏰ Time’s up!");
        }
    }, 1000);
}

function stopTimer() {
    clearInterval(timer);
}

function flipCard({ target: clickedCard }) {
    if (cardOne !== clickedCard && !disableDeck) {
        if (!gameStarted) {
            gameStarted = true;
            startTimer();
        }
        clickedCard.classList.add("flip");

        if (!cardOne) {
            return (cardOne = clickedCard);
        }

        cardTwo = clickedCard;
        disableDeck = true;
        moves++;
        movesEl.textContent = `Moves: ${moves}/${MAX_MOVES}`;

        // Check move limit
        if (moves >= MAX_MOVES) {
            stopTimer();
            setTimeout(() => {
                gameOver("❌ Out of moves!");
            }, 400);
            return;
        }

        let cardOneImg = cardOne.querySelector(".back-view img").src,
            cardTwoImg = cardTwo.querySelector(".back-view img").src;

        matchCards(cardOneImg, cardTwoImg);
    }
}

function matchCards(img1, img2) {
    if (img1 === img2) {
        matched++;
        scoreEl.textContent = `Score: ${matched}`;

        if (matched == 8) {
            stopTimer();
            setTimeout(() => {
                gameOver("🎉 You Won!");
            }, 500);
        }

        cardOne.removeEventListener("click", flipCard);
        cardTwo.removeEventListener("click", flipCard);
        cardOne = cardTwo = "";
        return (disableDeck = false);
    }
    setTimeout(() => {
        cardOne.classList.add("shake");
        cardTwo.classList.add("shake");
    }, 400);

    setTimeout(() => {
        cardOne.classList.remove("shake", "flip");
        cardTwo.classList.remove("shake", "flip");
        cardOne = cardTwo = "";
        disableDeck = false;
    }, 1200);
}

function shuffleCard() {
    matched = 0;
    moves = 0;
    seconds = 0;
    gameStarted = false;
    stopTimer();

    timerEl.textContent = `Time: ${TIME_LIMIT}s`;
    movesEl.textContent = `Moves: 0/${MAX_MOVES}`;
    scoreEl.textContent = `Score: 0`;

    disableDeck = false;
    cardOne = cardTwo = "";

    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8];
    arr.sort(() => (Math.random() > 0.5 ? 1 : -1));

    cards.forEach((card, i) => {
        card.classList.remove("flip");
        let imgTag = card.querySelector(".back-view img");
        imgTag.src = `images/img-${arr[i]}.png`;
        card.addEventListener("click", flipCard);
    });

    // Hide result card on restart
    resultCard.classList.add("hidden");
}

// Game Over
function gameOver(message) {
    resultMessage.textContent = message;
    finalStats.textContent = `Final Score: ${matched} | Moves: ${moves}/${MAX_MOVES} | Time: ${seconds}s`;
    resultCard.classList.remove("hidden");

    // Restart on Enter key or click anywhere
    document.addEventListener("keydown", restartHandler);
    document.addEventListener("click", restartHandler);
}

function restartHandler(e) {
    if (e.type === "click" || e.key === "Enter") {
        document.removeEventListener("keydown", restartHandler);
        document.removeEventListener("click", restartHandler);
        shuffleCard();
    }
}

shuffleCard();
