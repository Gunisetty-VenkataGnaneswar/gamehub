import { Routes, Route } from "react-router-dom";


import Home from "./Pages/Home";
import Quiz from "./pages/Quiz/Quiz";
import TicTacToe from "./Pages/TicTacToe/TicTacToe";
import Hangman from "./Pages/Hangman/Hangman";
import Anagram from "./Pages/Anagram/Anagram";

const App = () => {
  return (
   
    <Routes>
      <Route path="/" element={<Home />} />
      
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/tictactoe" element={<TicTacToe />} />
      <Route path="/hangman" element={<Hangman />} />
      <Route path="/anagram" element={<Anagram />} />
    </Routes>
  );
};

export default App;




