import React, { useState, useEffect } from 'react';
import './Game.css';

// Enhanced sound effects for young children
function playDing() {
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
  } catch (e) {
    // Audio context might be blocked if not triggered by user
  }
}

function playCheer() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, i) => {
      setTimeout(() => {
        const o = context.createOscillator();
        const g = context.createGain();
        o.connect(g);
        g.connect(context.destination);
        o.type = 'triangle';
        o.frequency.setValueAtTime(freq, context.currentTime);
        o.start();
        g.gain.setValueAtTime(0.1, context.currentTime);
        g.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2);
        setTimeout(() => o.stop(), 200);
      }, i * 100);
    });
    setTimeout(() => context.close(), 1000);
  } catch (e) {}
}

const CountingGame = ({ onHome, sound = true, onPlay, onComplete, completed = 0 }) => {
  const target = 10; // Changed from 20 to 10 for younger children
  const [count, setCount] = useState(0);
  const [showCelebration, setShowCelebration] = useState(false);
  const [floatingNumbers, setFloatingNumbers] = useState([]);

  // Enhanced speech synthesis with child-friendly voice
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      msg.rate = 0.9;
      msg.pitch = 1.2;
      msg.volume = 1;
      window.speechSynthesis.speak(msg);
    }
  };

  // Create floating number effects
  const createFloatingNumber = (number) => {
    const newNumber = {
      id: Date.now(),
      value: number,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      color: ['#FF6B6B', '#4ECDC4', '#FFD93D', '#74B9FF', '#00B894'][Math.floor(Math.random() * 5)]
    };
    setFloatingNumbers(prev => [...prev, newNumber]);
    setTimeout(() => {
      setFloatingNumbers(prev => prev.filter(n => n.id !== newNumber.id));
    }, 2000);
  };

  useEffect(() => {
    if (sound) speak(`Let's count to ${target}! Ready?`);
  }, [sound, target]);

  const increment = () => {
    if (onPlay) onPlay();
    setCount(prev => {
      const next = prev + 1;
      createFloatingNumber(next);
      
      if (sound) {
        speak(`${next}`);
        // Play different sounds for different numbers
        if (next === target) {
          playCheer();
        } else {
          playDing();
        }
      }
      
      if (next === target) {
        if (onComplete) onComplete();
        setShowCelebration(true);
        setTimeout(() => setShowCelebration(false), 3000);
      }
      return next;
    });
  };

  const reset = () => {
    setCount(0);
    setShowCelebration(false);
    setFloatingNumbers([]);
  };

  const handleNumberClick = (num) => {
    if (num === count + 1) {
      increment();
    }
  };

  return (
    <div className="game-container counting-game">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      
      {/* Progress and celebration */}
      {completed > 0 && (
        <div className="progress-badge">
          <span className="badge-icon">⭐</span>
          <span className="badge-text">Super Counter! {completed} times</span>
        </div>
      )}
      
      {/* Floating numbers effect */}
      <div className="floating-numbers">
        {floatingNumbers.map(num => (
          <div
            key={num.id}
            className="floating-number"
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

      {/* Main game area */}
      <div className="counting-area">
        <h2 className="game-title">Counting Adventure! 🐒</h2>
        
        {/* Interactive number display */}
        <div className="number-display-container">
          <div className="current-number" aria-live="polite">
            {count}
            {count > 0 && <span className="number-label">is the number!</span>}
          </div>
          
          {/* Next number hint */}
          {count < target && (
            <div className="next-hint">
              Next: <span className="next-number">{count + 1}</span>
            </div>
          )}
        </div>

        {/* Number buttons for interaction */}
        <div className="number-buttons">
          {Array.from({ length: Math.min(5, target - count + 1) }, (_, i) => {
            const num = count + i + 1;
            return num <= target ? (
              <button
                key={num}
                className="number-button"
                onClick={() => handleNumberClick(num)}
                disabled={count >= target}
              >
                <div className="number-circle">{num}</div>
                <div className="number-emoji">
                  {num === 1 && '🐵'} {num === 2 && '🐵🐵'} 
                  {num === 3 && '🐵🐵🐵'} {num === 4 && '🐵🐵🐵🐵'}
                  {num === 5 && '🐵🐵🐵🐵🐵'} {num > 5 && '🎉'}
                </div>
              </button>
            ) : null;
          })}
        </div>

        {/* Large increment button */}
        <button 
          className="big-count-button"
          onClick={increment}
          disabled={count >= target}
        >
          <span className="button-text">Count Up! +1</span>
          <span className="button-emoji">🐒</span>
        </button>

        {/* Reset button */}
        <button className="reset-button" onClick={reset}>
          Start Over 🔄
        </button>
      </div>

      {/* Celebration overlay */}
      {showCelebration && (
        <div className="celebration-overlay">
          <div className="celebration-text">🎉 Wonderful! You counted to {target}! 🎉</div>
          <div className="celebration-animals">
            <span className="animal-celebrate">🐵</span>
            <span className="animal-celebrate">🦜</span>
            <span className="animal-celebrate">🐘</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default CountingGame;