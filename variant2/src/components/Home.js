import React from 'react';
import './Home.css';

const Home = ({ onSelect, onSettings }) => {
  return (
    <div className="home-container">
      <div className="space-title-container">
        <h1 className="home-title">Space Math Adventure</h1>
        <div className="space-elements">
          <span className="space-emoji">🚀</span>
          <span className="space-emoji">⭐</span>
          <span className="space-emoji">🪐</span>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">Welcome to Space Math Adventure! Choose an activity or open settings.</span>
      <div className="home-buttons">
        <button className="home-button space-button" onClick={() => onSelect('counting')} aria-label="Counting game">
          <div className="button-icon">🚀</div>
          <span className="button-label">Rocket Counting</span>
        </button>
        <button className="home-button space-button" onClick={() => onSelect('shapes')} aria-label="Shapes game">
          <div className="button-icon">🪐</div>
          <span className="button-label">Planet Shapes</span>
        </button>
        <button className="home-button space-button" onClick={() => onSelect('compare')} aria-label="Comparison game">
          <div className="button-icon">⭐</div>
          <span className="button-label">Star Sizes</span>
        </button>
      </div>
      <button className="settings-button space-settings" onClick={onSettings} aria-label="Settings">
        <span className="settings-icon">⚙️</span>
        <span className="settings-text">Mission Control</span>
      </button>
    </div>
  );
};

export default Home;