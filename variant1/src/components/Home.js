import React from 'react';
import './Home.css';

const Home = ({ onSelect, onSettings }) => {
  return (
    <div className="home-container">
      <div className="jungle-title-container">
        <h1 className="home-title">Jungle Math Adventure</h1>
        <div className="jungle-animals">
          <span className="animal-emoji">🐒</span>
          <span className="animal-emoji">🦜</span>
          <span className="animal-emoji">🐘</span>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">Welcome to Jungle Math Adventure! Choose an activity or open settings.</span>
      <div className="home-buttons">
        <button className="home-button jungle-button" onClick={() => onSelect('counting')} aria-label="Counting game">
          <div className="button-icon">🐒</div>
          <span className="button-label">Count with Monkeys</span>
        </button>
        <button className="home-button jungle-button" onClick={() => onSelect('shapes')} aria-label="Shapes game">
          <div className="button-icon">🦜</div>
          <span className="button-label">Shape Safari</span>
        </button>
        <button className="home-button jungle-button" onClick={() => onSelect('compare')} aria-label="Comparison game">
          <div className="button-icon">🐘</div>
          <span className="button-label">Big or Small</span>
        </button>
      </div>
      <button className="settings-button jungle-settings" onClick={onSettings} aria-label="Settings">
        <span className="settings-icon">⚙️</span>
        <span className="settings-text">Camp Settings</span>
      </button>
    </div>
  );
};

export default Home;