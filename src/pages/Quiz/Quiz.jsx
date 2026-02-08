import { useState } from "react";
import "./Quiz.css";

const quizData = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
    answer: "New Delhi",
  },
  {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    answer: "Mars",
  },
  {
    question: "Who invented the computer?",
    options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
    answer: "Charles Babbage",
  },
  {
    question: "Which data structure follows FIFO?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue",
  },
  {
    question: "HTML stands for?",
    options: [
      "Hyper Text Markup Language",
      "Hyper Tool Markup Language",
      "Hyper Text Marketing Language",
      "Hyper Transfer Markup Language",
    ],
    answer: "Hyper Text Markup Language",
  },
];

const Quiz = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleOptionClick = (option) => {
    setSelected(option);
    if (option === quizData[currentIndex].answer) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);

    if (currentIndex + 1 < quizData.length) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setCurrentIndex(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
  };

  return (
    <section id="quiz" className="quiz">
      <h2>🧠 Quiz Game</h2>

      {showResult ? (
        <div className="result-card">
          <h3>🎉 Quiz Completed!</h3>
          <p>
            Your Score: <strong>{score}</strong> / {quizData.length}
          </p>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz-card">
          <p className="progress">
            Question {currentIndex + 1} of {quizData.length}
          </p>

          <h3 className="question">
            {quizData[currentIndex].question}
          </h3>

          <div className="options">
            {quizData[currentIndex].options.map((option, index) => (
              <button
                key={index}
                className={`option-btn ${
                  selected === option ? "selected" : ""
                }`}
                onClick={() => handleOptionClick(option)}
                disabled={selected !== null}
              >
                {option}
              </button>
            ))}
          </div>

          {selected && (
            <button className="next-btn" onClick={handleNext}>
              {currentIndex + 1 === quizData.length
                ? "Finish Quiz"
                : "Next →"}
            </button>
          )}
        </div>
      )}
    </section>
  );
};

export default Quiz;
