import React, { useState, useEffect } from 'react';
import './Home.css';

const Home = ({ onSelect, onSettings, stats }) => {
  const [celebration, setCelebration] = useState(false);
  const [confetti, setConfetti] = useState([]);

  // Create confetti effect when games are completed
  useEffect(() => {
    if (stats.counting.completed > 0 || stats.shapes.completed > 0 || stats.compare.completed > 0) {
      setCelebration(true);
      const newConfetti = [];
      for (let i = 0; i < 20; i++) {
        newConfetti.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          color: ['#FF6B6B', '#4ECDC4', '#FFD93D', '#74B9FF', '#00B894'][Math.floor(Math.random() * 5)],
          size: Math.random() * 10 + 5
        });
      }
      setConfetti(newConfetti);
      setTimeout(() => setCelebration(false), 3000);
    }
  }, [stats]);

  // Sound effects for interactions
  const playClickSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.1);
      
      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
      
      oscillator.start();
      setTimeout(() => audioContext.close(), 500);
    } catch (e) {
      // Audio context might be blocked
    }
  };

  const speakWelcome = () => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance('Welcome to Math Magic Land! Tap a colorful game to start learning numbers, shapes, and more!');
      msg.rate = 0.9;
      msg.pitch = 1.2;
      window.speechSynthesis.speak(msg);
    }
  };

  useEffect(() => {
    speakWelcome();
  }, []);

  return (
    <div className="home-container">
      {/* Confetti celebration */}
      {celebration && (
        <div className="confetti-container">
          {confetti.map((piece) => (
            <div
              key={piece.id}
              className="confetti-piece"
              style={{
                left: `${piece.x}%`,
                top: `${piece.y}%`,
                backgroundColor: piece.color,
                width: `${piece.size}px`,
                height: `${piece.size}px`,
                animationDelay: `${Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      )}

      {/* Header with animated title */}
      <div className="header-section">
        <div className="title-container">
          <h1 className="main-title">Math Magic Land</h1>
          <div className="subtitle">Fun Learning for Little Explorers</div>
        </div>
        
        {/* Animated characters */}
        <div className="character-row">
          <div className="character" style={{ animationDelay: '0s' }}>
            <div className="character-icon">🔢</div>
            <div className="character-name">Number Ninja</div>
          </div>
          <div className="character" style={{ animationDelay: '0.5s' }}>
            <div className="character-icon">🟦</div>
            <div className="character-name">Shape Star</div>
          </div>
          <div className="character" style={{ animationDelay: '1s' }}>
            <div className="character-icon">⚖️</div>
            <div className="character-name">Size Scout</div>
          </div>
        </div>
      </div>

      {/* Progress indicators */}
      <div className="progress-section">
        <div className="progress-card">
          <div className="progress-icon">🔢</div>
          <div className="progress-text">
            <div className="progress-label">Counting Champion</div>
            <div className="progress-value">{stats.counting.completed} completed</div>
          </div>
        </div>
        
        <div className="progress-card">
          <div className="progress-icon">🟦</div>
          <div className="progress-text">
            <div className="progress-label">Shape Master</div>
            <div className="progress-value">{stats.shapes.completed} completed</div>
          </div>
        </div>
        
        <div className="progress-card">
          <div className="progress-icon">⚖️</div>
          <div className="progress-text">
            <div className="progress-label">Comparison Pro</div>
            <div className="progress-value">{stats.compare.correct} correct</div>
          </div>
        </div>
      </div>

      {/* Game selection buttons */}
      <div className="game-grid">
        <button 
          className="game-card counting-card" 
          onClick={() => { onSelect('counting'); playClickSound(); }}
          aria-label="Counting game"
        >
          <div className="card-icon">🔢</div>
          <div className="card-title">Counting Adventure</div>
          <div className="card-subtitle">Learn numbers 1-10</div>
          <div className="card-emoji">🐒</div>
        </button>

        <button 
          className="game-card shapes-card" 
          onClick={() => { onSelect('shapes'); playClickSound(); }}
          aria-label="Shapes game"
        >
          <div className="card-icon">🟦</div>
          <div className="card-title">Shape Safari</div>
          <div className="card-subtitle">Discover colorful shapes</div>
          <div className="card-emoji">🦜</div>
        </button>

        <button 
          className="game-card comparison-card" 
          onClick={() => { onSelect('compare'); playClickSound(); }}
          aria-label="Comparison game"
        >
          <div className="card-icon">⚖️</div>
          <div className="card-title">Size Sorting</div>
          <div className="card-subtitle">Big or small?</div>
          <div className="card-emoji">🐘</div>
        </button>
      </div>

      {/* Settings button */}
      <button 
        className="settings-button" 
        onClick={() => { onSettings(); playClickSound(); }}
        aria-label="Settings"
      >
        <div className="settings-icon">⚙️</div>
        <div className="settings-text">Magic Settings</div>
      </button>

      {/* Interactive elements */}
      <div className="interactive-elements">
        <div className="floating-number">1</div>
        <div className="floating-shape">🟦</div>
        <div className="floating-star">⭐</div>
      </div>
    </div>
  );
};

export default Home;