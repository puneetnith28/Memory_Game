
import React, { useState, useEffect, useRef } from 'react';
import './style.css';

const images = [
  'img-1.png', 'img-2.png', 'img-3.png', 'img-4.png',
  'img-5.png', 'img-6.png', 'img-7.png', 'img-8.png'
];

interface Card {
  id: number;
  img: string;
  matched: boolean;
  flipped: boolean;
}

const MAX_MOVES = 25;

const shuffleArray = (array: any[]) => {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
};

function MemoryCardGame() {
  const [cards, setCards] = useState([]);
  const [firstCard, setFirstCard] = useState(null);
  const [secondCard, setSecondCard] = useState(null);
  const [disableDeck, setDisableDeck] = useState(false);
  const [moves, setMoves] = useState(0);
  const [matched, setMatched] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultMessage, setResultMessage] = useState('');
  // timerRef and seconds removed

  // Shuffle and reset cards
  const resetGame = () => {
    const doubled = images.concat(images);
    const shuffled = shuffleArray(doubled);
    setCards(
      shuffled.map((img, idx) => ({
        id: idx,
        img,
        matched: false,
        flipped: false,
      }))
    );
    setFirstCard(null);
    setSecondCard(null);
    setMoves(0);
    setMatched(0);
    setGameStarted(false);
    setDisableDeck(false);
    setShowResult(false);
    setResultMessage('');
  };

  useEffect(() => {
    resetGame();
    // eslint-disable-next-line
  }, []);



  useEffect(() => {
    if (moves >= MAX_MOVES && !showResult) {
      setResultMessage('❌ Out of moves!');
      setShowResult(true);
      setGameStarted(false);
    }
  }, [moves, showResult]);

  useEffect(() => {
    if (matched === 8 && !showResult) {
      setResultMessage('🎉 You Won!');
      setShowResult(true);
      setGameStarted(false);
    }
  }, [matched, showResult]);

  // Card click handler
  const handleCardClick = (idx: number) => {
    if (disableDeck || cards[idx].flipped || cards[idx].matched || showResult) return;
    if (!gameStarted) setGameStarted(true);
    let newCards = [...cards];
    newCards[idx].flipped = true;
    setCards(newCards);
    if (firstCard === null) {
      setFirstCard(idx);
    } else if (secondCard === null) {
      setSecondCard(idx);
      setDisableDeck(true);
      setMoves((m) => m + 1);
      setTimeout(() => {
        const first = newCards[firstCard];
        const second = newCards[idx];
        if (first.img === second.img) {
          newCards[firstCard].matched = true;
          newCards[idx].matched = true;
          setMatched((mat) => mat + 1);
        } else {
          newCards[firstCard].flipped = false;
          newCards[idx].flipped = false;
        }
        setCards([...newCards]);
        setFirstCard(null);
        setSecondCard(null);
        setDisableDeck(false);
      }, 800);
    }
  };

  // Restart on Enter or click result card
  useEffect(() => {
    if (!showResult) return;
    const handler = (e: KeyboardEvent | MouseEvent) => {
      if ((e instanceof KeyboardEvent && e.key === 'Enter') || e instanceof MouseEvent) {
        resetGame();
      }
    };
    window.addEventListener('keydown', handler);
    window.addEventListener('click', handler);
    return () => {
      window.removeEventListener('keydown', handler);
      window.removeEventListener('click', handler);
    };
  }, [showResult]);



  return (
    <div className="wrapper">
      <h2 className="game-title">🃏 Memory Card Game</h2>
      <div className="stats">
        <div className="stat-box">
          <span id="moves">👣 Moves: {moves}/{MAX_MOVES}</span>
        </div>
      </div>
      <div id="resultCard" className={`result-card${showResult ? '' : ' hidden'}`}> 
        <h2 id="resultMessage">{resultMessage}</h2>
        <p id="finalStats">Moves: {moves}/{MAX_MOVES}</p>
        <small>Press Enter or Tap to Restart</small>
      </div>
      <ul className="cards">
        {cards.map((card, idx) => (
          <li
            className={`card${card.flipped || card.matched ? ' flip' : ''}`}
            key={card.id}
            onClick={() => handleCardClick(idx)}
          >
            <div className="view front-view">
              <img src="images/que_icon.svg" alt="icon" />
            </div>
            <div className="view back-view">
              <img src={`images/${card.img}`} alt="card-img" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MemoryCardGame;
