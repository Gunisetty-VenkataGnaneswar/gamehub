import { useState } from "react";
import "./Anagram.css";

const WORDS = [
  "REACT",
  "JAVASCRIPT",
  "COMPUTER",
  "PROGRAM",
  "DEVELOPER",
  "HANGMAN",
  "QUIZ",
];

const shuffleWord = (word) => {
  return word
    .split("")
    .sort(() => Math.random() - 0.5)
    .join("");
};

const Anagram = () => {
  const [originalWord, setOriginalWord] = useState(
    WORDS[Math.floor(Math.random() * WORDS.length)]
  );
  const [scrambledWord, setScrambledWord] = useState(
    shuffleWord(originalWord)
  );
  const [userInput, setUserInput] = useState("");
  const [message, setMessage] = useState("");

  const checkAnswer = () => {
    if (userInput.toUpperCase() === originalWord) {
      setMessage("🎉 Correct! Well done.");
    } else {
      setMessage("❌ Wrong answer. Try again!");
    }
  };

  const restartGame = () => {
    const newWord = WORDS[Math.floor(Math.random() * WORDS.length)];
    setOriginalWord(newWord);
    setScrambledWord(shuffleWord(newWord));
    setUserInput("");
    setMessage("");
  };

  return (
    <section id="anagram" className="anagram">
      <h2>🔀 Anagram Game</h2>

      <div className="anagram-card">
        <p className="hint">Rearrange the letters:</p>

        <h3 className="scrambled">{scrambledWord}</h3>

        <input
          type="text"
          placeholder="Your answer..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className="answer-input"
        />

        <div className="actions">
          <button onClick={checkAnswer} className="check-btn">
            Check
          </button>
          <button onClick={restartGame} className="restart-btn">
            New Word
          </button>
        </div>

        {message && <p className="message">{message}</p>}
      </div>
    </section>
  );
};

export default Anagram;
