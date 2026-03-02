import React, { useState, useEffect } from 'react';
import './Game.css';

function playCorrect() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, i) => {
      setTimeout(() => {
        const o = context.createOscillator();
        const g = context.createGain();
        o.connect(g);
        g.connect(context.destination);
        o.type = 'sine';
        o.frequency.setValueAtTime(freq, context.currentTime);
        o.start();
        g.gain.setValueAtTime(0.1, context.currentTime);
        g.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2);
        setTimeout(() => o.stop(), 200);
      }, i * 150);
    });
    setTimeout(() => context.close(), 1000);
  } catch (e) {}
}

function playWrong() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const o = context.createOscillator();
    const g = context.createGain();
    o.connect(g);
    g.connect(context.destination);
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(220, context.currentTime);
    o.frequency.exponentialRampToValueAtTime(110, context.currentTime + 0.3);
    o.start();
    g.gain.setValueAtTime(0.1, context.currentTime);
    g.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);
    setTimeout(() => context.close(), 500);
  } catch (e) {}
}

const ComparisonGame = ({ onHome, sound = true, onPlay, onComplete, onCorrect, correctCount = 0 }) => {
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [question, setQuestion] = useState('bigger'); // or "smaller"
  const [announcement, setAnnouncement] = useState('');
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState('');
  const [floatingNumbers, setFloatingNumbers] = useState([]);
  const [difficulty, setDifficulty] = useState(1); // 1-5 for different number ranges

  const getNumberRange = (level) => {
    switch (level) {
      case 1: return { min: 1, max: 5 };
      case 2: return { min: 1, max: 10 };
      case 3: return { min: 1, max: 15 };
      case 4: return { min: 1, max: 20 };
      case 5: return { min: 5, max: 25 };
      default: return { min: 1, max: 10 };
    }
  };

  const newQuestion = React.useCallback(() => {
    const range = getNumberRange(difficulty);
    const a = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    let b = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    while (b === a) b = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
    
    setLeft(a);
    setRight(b);
    setQuestion(Math.random() < 0.5 ? 'bigger' : 'smaller');
    setShowFeedback(false);
  }, [difficulty]);

  useEffect(() => {
    newQuestion();
  }, [newQuestion]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      msg.rate = 0.9;
      msg.pitch = 1.2;
      window.speechSynthesis.speak(msg);
    }
  };

  useEffect(() => {
    if (sound) speak(`Which number is ${question}? Left is ${left}, right is ${right}`);
  }, [left, right, question, sound]);

  const createFloatingNumber = (number, isCorrect) => {
    const newNumber = {
      id: Date.now(),
      value: number,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      color: isCorrect ? '#00B894' : '#E17055',
      isCorrect
    };
    setFloatingNumbers(prev => [...prev, newNumber]);
    setTimeout(() => {
      setFloatingNumbers(prev => prev.filter(n => n.id !== newNumber.id));
    }, 2000);
  };

  const choose = (side) => {
    if (onPlay) onPlay();
    let correctSide;
    if (question === 'bigger') correctSide = left > right ? 'left' : 'right';
    else correctSide = left < right ? 'left' : 'right';
    
    if (side === correctSide) {
      if (sound) playCorrect();
      if (onComplete) onComplete();
      if (onCorrect) onCorrect();
      setFeedbackType('correct');
      setShowFeedback(true);
      setAnnouncement('Amazing! You got it right!');
      createFloatingNumber(side === 'left' ? left : right, true);
      setTimeout(() => {
        setShowFeedback(false);
        newQuestion();
      }, 1500);
      if (sound) speak(`Excellent! ${side === 'left' ? left : right} is ${question}!`);
    } else {
      if (sound) playWrong();
      setFeedbackType('wrong');
      setShowFeedback(true);
      setAnnouncement(`Not quite! Try again!`);
      createFloatingNumber(side === 'left' ? left : right, false);
      if (sound) speak(`Oops! The ${correctSide} number is ${side === 'left' ? left : right}.`);
    }
  };

  const increaseDifficulty = () => {
    if (difficulty < 5) {
      setDifficulty(prev => prev + 1);
      if (sound) speak(`Level up! Numbers are getting bigger!`);
    }
  };

  const decreaseDifficulty = () => {
    if (difficulty > 1) {
      setDifficulty(prev => prev - 1);
      if (sound) speak(`Let's make it easier!`);
    }
  };

  return (
    <div className="game-container comparison-game">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      
      {/* Progress badge */}
      {correctCount > 0 && (
        <div className="progress-badge">
          <span className="badge-icon">⭐</span>
          <span className="badge-text">Comparison Pro! {correctCount} correct</span>
        </div>
      )}
      
      {/* Floating numbers effect */}
      <div className="floating-numbers">
        {floatingNumbers.map(num => (
          <div
            key={num.id}
            className={`floating-number ${num.isCorrect ? 'correct' : 'wrong'}`}
            style={{
              left: `${num.x}%`,
              top: `${num.y}%`,
              color: num.color,
              animationDelay: '0s'
            }}
          >
            {num.value}
          </div>
        ))}
      </div>

      <h2 className="game-title">Size Sorting! ⚖️</h2>
      
      {/* Difficulty indicator */}
      <div className="difficulty-display">
        <span className="difficulty-label">Level: {difficulty}</span>
        <div className="difficulty-bars">
          {[1, 2, 3, 4, 5].map(level => (
            <div
              key={level}
              className={`difficulty-bar ${level <= difficulty ? 'active' : 'inactive'}`}
            />
          ))}
        </div>
      </div>

      {/* Question text */}
      <div className="question-text">
        Which number is <span className="question-word">{question}</span>?
      </div>

      {/* Comparison display */}
      <div className="comparison-display">
        <button 
          className="game-button comparison-button left-button" 
          onClick={() => choose('left')}
        >
          <div className="number-display">{left}</div>
          <div className="button-label">Left</div>
        </button>
        
        <div className="comparison-symbol">
          {question === 'bigger' ? '>' : '<'}
        </div>
        
        <button 
          className="game-button comparison-button right-button" 
          onClick={() => choose('right')}
        >
          <div className="number-display">{right}</div>
          <div className="button-label">Right</div>
        </button>
      </div>

      {/* Feedback overlay */}
      {showFeedback && (
        <div className={`feedback-overlay ${feedbackType}`}>
          <div className="feedback-text">
            {feedbackType === 'correct' ? '🎉 Super job!' : '🤔 Keep trying!'}
          </div>
        </div>
      )}

      <div aria-live="assertive" style={{ position: 'absolute', left: '-10000px' }}>{announcement}</div>
      
      {/* Difficulty controls */}
      <div className="difficulty-controls">
        <button 
          className="difficulty-button"
          onClick={decreaseDifficulty}
          disabled={difficulty <= 1}
        >
          Easier ➖
        </button>
        <button 
          className="difficulty-button"
          onClick={increaseDifficulty}
          disabled={difficulty >= 5}
        >
          Harder ➕
        </button>
      </div>

      {/* Hint button */}
      <button 
        className="hint-button"
        onClick={() => {
          const correctSide = question === 'bigger' 
            ? (left > right ? 'left' : 'right')
            : (left < right ? 'left' : 'right');
          if (sound) speak(`The ${correctSide} number is ${question}`);
          setAnnouncement(`Hint: The ${correctSide} number is ${question}`);
        }}
      >
        💡 Need a Hint?
      </button>
    </div>
  );
};

export default ComparisonGame;