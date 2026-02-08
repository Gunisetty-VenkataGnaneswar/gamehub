import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <section className="home">
      {/* Hero Section */}
      <div className="home-hero">
        <h1>🎮 Welcome to GameHub</h1>
        <h4>One hub. Multiple games. Endless fun.  
          One hub. Multiple games. Endless fun.  
          Challenge your brain with quizzes or relax with classic games.
        </h4>

        {/* Navigate instead of scroll */}
       
        
      </div>

      {/* Games Section */}
      <div className="games-section">
        <h2>🎯 Available Games</h2>

        <div className="games-grid">
          <div className="game-card">
            <h3>🧠 GK Quiz</h3>
            <p>Test your general knowledge with exciting questions.</p>
            <Link to="/quiz">Play Now →</Link>
            <Link to="/quiz" className="hero-btn">🧠 GK Quiz</Link>
          </div>

          <div className="game-card">
            <h3>❌⭕ Tic Tac Toe</h3>
            <p>Classic strategy game for two players.</p>
            <Link to="/tictactoe">Play Now →</Link>
            <Link to="/tictactoe" className="hero-btn">❌⭕ Tic Tac Toe</Link>
          </div>

          <div className="game-card">
            <h3>🔤 Hangman</h3>
            <p>Guess the word before you run out of chances.</p>
            <Link to="/hangman">Play Now →</Link>
            <Link to="/hangman" className="hero-btn">🔤 Hangman</Link>
          </div>

          <div className="game-card">
            <h3>🔀 Anagram</h3>
            <p>Rearrange letters and sharpen your vocabulary.</p>
            <Link to="/anagram">Play Now →</Link>
            <Link to="/anagram" className="hero-btn">🔀 Anagram</Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;

