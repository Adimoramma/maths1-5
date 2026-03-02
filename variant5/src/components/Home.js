import React from 'react';
import './Home.css';

const Home = ({ onSelect, onSettings }) => {
  return (
    <div className="home-container">
      <div className="jungle-title-container">
        <h1 className="home-title">🌈 Math Magic Land! 🌈</h1>
        <div className="jungle-animals">
          <span className="animal-emoji" role="img" aria-label="Happy face">😊</span>
          <span className="animal-emoji" role="img" aria-label="Star">⭐</span>
          <span className="animal-emoji" role="img" aria-label="Balloon">🎈</span>
        </div>
      </div>
      <span className="sr-only" aria-live="polite">Welcome to Math Magic Land! Choose an activity or open settings.</span>
      
      <div className="home-buttons">
        <button 
          className="home-button counting-button" 
          onClick={() => onSelect('counting')} 
          aria-label="Counting game"
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          <div className="button-icon">🔢</div>
          <span className="button-label">Counting Fun!</span>
          <div className="button-subtitle">1-2-3-4-5</div>
        </button>
        
        <button 
          className="home-button shapes-button" 
          onClick={() => onSelect('shapes')} 
          aria-label="Shapes game"
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          <div className="button-icon">🟦</div>
          <span className="button-label">Shape Party!</span>
          <div className="button-subtitle">Circles & Squares</div>
        </button>
        
        <button 
          className="home-button compare-button" 
          onClick={() => onSelect('compare')} 
          aria-label="Comparison game"
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          <div className="button-icon">⚖️</div>
          <span className="button-label">Big or Small?</span>
          <div className="button-subtitle">Which is bigger?</div>
        </button>
      </div>
      
      <div className="progress-display">
        <div className="progress-text">🌟 You're doing great! 🌟</div>
      </div>
      
      <button 
        className="settings-button" 
        onClick={onSettings} 
        aria-label="Settings"
        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
      >
        <span className="settings-icon">🎨</span>
        <span className="settings-text">Make it Pretty!</span>
      </button>
    </div>
  );
};

export default Home;
