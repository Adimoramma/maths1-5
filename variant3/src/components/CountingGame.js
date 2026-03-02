import React, { useState, useEffect } from 'react';
import './Game.css';

// enhanced tone generator for positive feedback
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
    // audio context might be blocked if not triggered by user
    // ignore errors
  }
}

// celebratory sound effect
function playCelebration() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const o = context.createOscillator();
    const g = context.createGain();
    o.connect(g);
    g.connect(context.destination);
    o.type = 'triangle';
    
    const now = context.currentTime;
    o.frequency.setValueAtTime(880, now);
    o.frequency.exponentialRampToValueAtTime(1760, now + 0.3);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.00001, now + 0.5);
    setTimeout(() => context.close(), 600);
  } catch (e) {}
}

const CountingGame = ({ onHome, sound = true, onPlay, onComplete, completed = 0 }) => {
  const target = 20; // always count to 20
  const [count, setCount] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [progress, setProgress] = useState(0);

  // speak instructions using speechSynthesis
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(msg);
    }
  };

  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (sound) speak(`Count to ${target}`);
  }, [sound]);

  const increment = () => {
    if (onPlay) onPlay();
    setCount(prev => {
      const next = prev + 1;
      const newProgress = (next / target) * 100;
      setProgress(newProgress);
      
      if (sound) speak(`${next}`); // speak number on every increment
      
      if (next === target) {
        if (sound) {
          playDing();
          playCelebration();
        }
        if (onComplete) onComplete();
        setAnnouncement(`Excellent! You counted to ${target}!`);
        setCelebrating(true);
        setTimeout(() => setCelebrating(false), 2000);
      }
      return next;
    });
  };

  const reset = () => {
    setCount(0);
    setProgress(0);
    setAnnouncement('');
    setCelebrating(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      increment();
    }
  };

  return (
    <div className="game-container">
      <div className="jungle-atmosphere">
        <div className="floating-leaf"></div>
        <div className="floating-leaf"></div>
        <div className="floating-leaf"></div>
      </div>
      
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      <h2>Count to {target}</h2>
      {completed > 0 && <div className="score">⭐ Completed {completed} times</div>}
      
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <button 
        className="sound-button" 
        onClick={() => speak(`Count to ${target}`)}
        title="Listen to instructions"
      >
        🔊
      </button>
      
      <div className="count-display" aria-live="polite">
        <span className={`count-number ${celebrating ? 'celebrating' : ''}`}>
          {count}
        </span>
        {count === target && <span className="celebrate"> 🎉</span>}
      </div>
      
      <div aria-live="assertive" style={{position:'absolute', left:'-10000px'}}>{announcement}</div>
      
      <div className="game-controls">
        <button 
          className="game-button count-btn" 
          onClick={increment}
          onKeyDown={handleKeyPress}
          aria-label="Add one"
        >
          <span className="btn-icon">➕</span>
          <span className="btn-text">Add One</span>
        </button>
        
        <button 
          className="game-button reset-btn" 
          onClick={reset}
          aria-label="Reset counter"
        >
          <span className="btn-icon">🔄</span>
          <span className="btn-text">Reset</span>
        </button>
      </div>
      
      {celebrating && (
        <div className="confetti">
          <div className="confetti-piece" style={{ animationDelay: '0s' }}></div>
          <div className="confetti-piece" style={{ animationDelay: '0.1s' }}></div>
          <div className="confetti-piece" style={{ animationDelay: '0.2s' }}></div>
          <div className="confetti-piece" style={{ animationDelay: '0.3s' }}></div>
          <div className="confetti-piece" style={{ animationDelay: '0.4s' }}></div>
        </div>
      )}
    </div>
  );
};

export default CountingGame;
