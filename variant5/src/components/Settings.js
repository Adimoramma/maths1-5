import React from 'react';
import './Game.css';

const Settings = ({ onHome, soundOn, toggleSound, highContrast, toggleContrast, stats }) => {
  const totalStars = stats.counting.completed + stats.shapes.completed + stats.compare.correct;
  
  return (
    <div className="game-container">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      
      <div className="settings-header">
        <h2>🎨 Make it Pretty! 🎨</h2>
        <p>Customize your learning adventure</p>
      </div>

      <div className="settings-options">
        <div className="setting-item">
          <h3>🔊 Sound</h3>
          <p>Turn sounds on or off</p>
          <button 
            className={`setting-button ${soundOn ? 'on' : 'off'}`}
            onClick={toggleSound}
          >
            {soundOn ? '🔊 Sound On' : '🔇 Sound Off'}
          </button>
        </div>

        <div className="setting-item">
          <h3>🌈 Colors</h3>
          <p>Make everything bright and clear</p>
          <button 
            className={`setting-button ${highContrast ? 'on' : 'off'}`}
            onClick={toggleContrast}
          >
            {highContrast ? '🌈 High Contrast' : '🎨 Normal Colors'}
          </button>
        </div>
      </div>

      <div className="progress-section">
        <h3>⭐ Your Stars! ⭐</h3>
        <div className="stars-display">
          {[...Array(Math.min(totalStars, 10))].map((_, i) => (
            <span key={i} className="star-animation">⭐</span>
          ))}
          {totalStars > 10 && <span className="extra-stars">+{totalStars - 10}</span>}
        </div>
        
        <div className="progress-stats">
          <div className="stat-item">
            <span className="stat-label">🔢 Counting:</span>
            <span className="stat-value">{stats.counting.completed} stars</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">🟦 Shapes:</span>
            <span className="stat-value">{stats.shapes.completed} stars</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">⚖️ Big/Small:</span>
            <span className="stat-value">{stats.compare.correct} stars</span>
          </div>
        </div>

        <div className="progress-help">
          <p>Keep playing to earn more stars! 🌟</p>
        </div>

        <button 
          className="reset-button"
          onClick={() => {
            if (window.confirm('Clear all your stars?')) {
              localStorage.removeItem('maths1-5-stats');
              // announce before reload
              const live = document.getElementById('reset-announcement');
              if (live) live.textContent = 'All stars cleared!';
              setTimeout(() => window.location.reload(), 500);
            }
          }}
        >
          🧹 Clean Slate
        </button>
      </div>

      <div id="reset-announcement" aria-live="assertive" style={{position:'absolute', left:'-10000px'}}></div>
    </div>
  );
};

export default Settings;
