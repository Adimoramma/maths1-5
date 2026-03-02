import React, { useState, useEffect } from 'react';
import './Home.css';

const Home = ({ onSelect, onSettings }) => {
  const [selectedGame, setSelectedGame] = useState(null);
  const [showProgress, setShowProgress] = useState(false);
  const [timeOfDay, setTimeOfDay] = useState('day');

  // Auto-rotate animals and change time of day
  useEffect(() => {
    const interval = setInterval(() => {
      const animals = document.querySelectorAll('.animal-emoji');
      animals.forEach((animal, index) => {
        animal.style.transform = `rotate(${Math.sin(Date.now() / 1000 + index) * 10}deg)`;
      });
      
      // Cycle through time of day
      const times = ['day', 'sunset', 'night'];
      const currentIndex = times.indexOf(timeOfDay);
      const nextIndex = (currentIndex + 1) % times.length;
      setTimeOfDay(times[nextIndex]);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [timeOfDay]);

  const handleGameClick = (game) => {
    setSelectedGame(game);
    // Play sound effect
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(`Starting ${game} game!`);
      window.speechSynthesis.speak(msg);
    }
    setTimeout(() => onSelect(game), 300);
  };

  return (
    <div className={`home-container ${timeOfDay}`}>
      <div className="jungle-atmosphere">
        <div className="floating-leaf"></div>
        <div className="floating-leaf"></div>
        <div className="floating-leaf"></div>
        <div className="floating-leaf"></div>
      </div>
      
      {/* Dynamic Sky Background */}
      <div className="sky-layer">
        <div className="sun-moon"></div>
        <div className="stars"></div>
      </div>
      
      {/* Jungle Canopy */}
      <div className="canopy-layer">
        <div className="tree-silhouette"></div>
        <div className="vines"></div>
      </div>

      <div className="home-content">
        <div className="jungle-title-container">
          <h1 className="home-title">Jungle Math Adventure</h1>
          <div className="jungle-animals">
            <span className="animal-emoji" style={{ animationDelay: '0s' }}>🐒</span>
            <span className="animal-emoji" style={{ animationDelay: '0.5s' }}>🦜</span>
            <span className="animal-emoji" style={{ animationDelay: '1s' }}>🐘</span>
          </div>
        </div>
        
        <span className="sr-only" aria-live="polite">Welcome to Jungle Math Adventure! Choose an activity or open settings.</span>
        
        <div className="game-grid">
          <div className={`game-card ${selectedGame === 'counting' ? 'selected' : ''}`} onClick={() => handleGameClick('counting')}>
            <div className="card-icon">🐒</div>
            <div className="card-content">
              <h3>Count with Monkeys</h3>
              <p>Learn numbers 1-20</p>
              <div className="card-glow"></div>
            </div>
          </div>
          
          <div className={`game-card ${selectedGame === 'shapes' ? 'selected' : ''}`} onClick={() => handleGameClick('shapes')}>
            <div className="card-icon">🦜</div>
            <div className="card-content">
              <h3>Shape Safari</h3>
              <p>Discover geometric forms</p>
              <div className="card-glow"></div>
            </div>
          </div>
          
          <div className={`game-card ${selectedGame === 'compare' ? 'selected' : ''}`} onClick={() => handleGameClick('compare')}>
            <div className="card-icon">🐘</div>
            <div className="card-content">
              <h3>Big or Small</h3>
              <p>Compare numbers</p>
              <div className="card-glow"></div>
            </div>
          </div>
        </div>
        
        <div className="home-actions">
          <button 
            className="progress-button"
            onClick={() => setShowProgress(!showProgress)}
          >
            📊 Progress Report
          </button>
          
          <button 
            className="settings-button"
            onClick={onSettings}
            aria-label="Settings"
          >
            ⚙️ Settings
          </button>
        </div>
      </div>

      {showProgress && (
        <div className="progress-modal">
          <div className="progress-content">
            <h3>Adventure Progress</h3>
            <div className="progress-stats">
              <div className="stat-item">
                <span className="stat-icon">🐒</span>
                <span className="stat-text">Counting: Ready to explore!</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🦜</span>
                <span className="stat-text">Shapes: Discover new forms!</span>
              </div>
              <div className="stat-item">
                <span className="stat-icon">🐘</span>
                <span className="stat-text">Comparison: Test your skills!</span>
              </div>
            </div>
            <button 
              className="close-progress"
              onClick={() => setShowProgress(false)}
            >
              Continue Adventure
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
