import React, {useState, useEffect} from 'react'
import './App.css'

const CODE_LENGTH = 4
const MAX_ATTEMPTS =10

function App() {
  const [secretCode, setSecretCode] = useState([]);
  const [currentGuess, setCurrentGuess] = useState([]);
  const [history, setHistory] = useState([]);
  const [gameState, setGameState] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [message, setMessage] = useState('Enter 4 digits to crack the vault.');

   // Generate a new 4-digit secret code (digits 0-9)
  const startNewGame = () => {
    const newCode = Array.from({ length: CODE_LENGTH }, () =>
      Math.floor(Math.random() * 10)
    );
    setSecretCode(newCode);
    setCurrentGuess([]);
    setHistory([]);
    setGameState('playing');
    setMessage('Enter 4 digits to crack the vault.');
  };

  useEffect(() => {
    startNewGame();
  }, []);

}

export default App
