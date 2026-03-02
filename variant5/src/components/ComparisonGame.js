import React, { useState } from 'react';
import './Game.css';

function playClick() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const o = context.createOscillator();
    const g = context.createGain();
    o.connect(g);
    g.connect(context.destination);
    o.type = 'sine';
    o.frequency.setValueAtTime(880, context.currentTime);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + 0.3);
    setTimeout(() => context.close(), 500);
  } catch (e) {}
}

// comparison questions using visual representations for young children
const ComparisonGame = ({ onHome, sound = true, onPlay, onComplete, onCorrect, correctCount = 0 }) => {
  const [left, setLeft] = useState(0);
  const [right, setRight] = useState(0);
  const [question, setQuestion] = useState('bigger'); // or "smaller"
  const [announcement, setAnnouncement] = useState('');
  const [showVisuals, setShowVisuals] = useState(false);

  const newQuestion = React.useCallback(() => {
    const a = Math.floor(Math.random() * 5) + 1; // Numbers 1-5 for young children
    let b = Math.floor(Math.random() * 5) + 1;
    while (b === a) b = Math.floor(Math.random() * 5) + 1;
    setLeft(a);
    setRight(b);
    setQuestion(Math.random() < 0.5 ? 'bigger' : 'smaller');
    setShowVisuals(false);
  }, []);

  React.useEffect(() => {
    newQuestion();
  }, [newQuestion]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      msg.rate = 0.8; // slower for young children
      msg.pitch = 1.2; // higher pitch for kids
      window.speechSynthesis.speak(msg);
    }
  };

  React.useEffect(() => {
    if (sound) {
      speak(`Which number is ${question}?`);
      setTimeout(() => {
        speak(`Left has ${left} dots, right has ${right} dots`);
        setShowVisuals(true);
      }, 1000);
    }
  }, [left, right, question, sound]);

  const choose = (side) => {
    if (onPlay) onPlay();
    let correctSide;
    if (question === 'bigger') correctSide = left > right ? 'left' : 'right';
    else correctSide = left < right ? 'left' : 'right';
    
    if (side === correctSide) {
      if (sound) playClick();
      if (onComplete) onComplete();
      if (onCorrect) onCorrect();
      setAnnouncement(`🎉 Great job! That's right! 🎉`);
      setTimeout(newQuestion, 1500); // Move to next after celebration
    } else {
      setAnnouncement(`Try again! Count the dots carefully.`);
      if (sound) speak(`Try again!`);
    }
  };

  // Generate visual dots for counting
  const renderDots = (count, color) => {
    return (
      <div className="dots-container">
        {[...Array(count)].map((_, i) => (
          <span key={i} className="dot" style={{backgroundColor: color}}></span>
        ))}
      </div>
    );
  };

  return (
    <div className="game-container">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      {correctCount > 0 && <div className="score">⭐ You're getting smart! {correctCount} correct</div>}
      
      <div className="comparison-instruction">
        <h2>🔢 Big or Small? 🔢</h2>
        <p>Which side has more?</p>
        <button className="game-button" onClick={() => speak(`Which number is ${question}? Left has ${left} dots, right has ${right} dots`)}>
          🔊 Listen
        </button>
      </div>

      <div className="comparison-question">
        <p className="question-text">Which is {question}?</p>
      </div>

      <div className="comparison-display">
        <div className="side-container">
          <div className="side-label">👈 LEFT</div>
          <button 
            className="comparison-button" 
            onClick={() => choose('left')}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {left}
          </button>
          {showVisuals && renderDots(left, '#FF6B6B')}
        </div>
        
        <div className="vs-container">
          <span className="vs-text">VS</span>
        </div>
        
        <div className="side-container">
          <div className="side-label">👉 RIGHT</div>
          <button 
            className="comparison-button" 
            onClick={() => choose('right')}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {right}
          </button>
          {showVisuals && renderDots(right, '#4ECDC4')}
        </div>
      </div>

      <div aria-live="assertive" style={{position:'absolute', left:'-10000px'}}>{announcement}</div>
      
      <div className="comparison-help">
        <p>💡 Tip: Count the dots to help you decide!</p>
      </div>
    </div>
  );
};

export default ComparisonGame;
