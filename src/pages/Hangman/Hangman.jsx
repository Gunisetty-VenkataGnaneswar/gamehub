import { useState } from "react";
import "./Hangman.css";

const WORDS = [
  "REACT",
  "JAVASCRIPT",
  "HANGMAN",
  "COMPUTER",
  "PROGRAMMING",
  "DEVELOPER",
];

const MAX_WRONG = 6;

const Hangman = () => {
  const [word, setWord] = useState(
    WORDS[Math.floor(Math.random() * WORDS.length)]
  );
  const [guessedLetters, setGuessedLetters] = useState([]);
  const [wrongCount, setWrongCount] = useState(0);

  const handleGuess = (letter) => {
    if (guessedLetters.includes(letter)) return;

    setGuessedLetters((prev) => [...prev, letter]);

    if (!word.includes(letter)) {
      setWrongCount((prev) => prev + 1);
    }
  };

  const restartGame = () => {
    setWord(WORDS[Math.floor(Math.random() * WORDS.length)]);
    setGuessedLetters([]);
    setWrongCount(0);
  };

  const isWinner = word
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const isLoser = wrongCount >= MAX_WRONG;

  return (
    <section id="hangman" className="hangman">
      <h2>🔤 Hangman Game</h2>

      {/* Word Display */}
      <div className="word">
        {word.split("").map((letter, index) => (
          <span key={index} className="letter">
            {guessedLetters.includes(letter) || isLoser ? letter : "_"}
          </span>
        ))}
      </div>

      {/* Status */}
      <p className="status">
        Wrong guesses: {wrongCount} / {MAX_WRONG}
      </p>

      {/* Keyboard */}
      <div className="keyboard">
        {"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((letter) => (
          <button
            key={letter}
            onClick={() => handleGuess(letter)}
            disabled={
              guessedLetters.includes(letter) || isWinner || isLoser
            }
            className="key-btn"
          >
            {letter}
          </button>
        ))}
      </div>

      {/* Result */}
      {(isWinner || isLoser) && (
        <div className="result">
          <p>
            {isWinner
              ? "🎉 You Won!"
              : `😢 You Lost! Word was "${word}"`}
          </p>
          <button onClick={restartGame} className="restart-btn">
            Restart Game
          </button>
        </div>
      )}
    </section>
  );
};

export default Hangman;
