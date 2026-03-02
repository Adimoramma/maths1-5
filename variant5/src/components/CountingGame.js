import React, { useState } from 'react';
import './Game.css';

// simple tone generator for positive feedback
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

const CountingGame = ({ onHome, sound = true, onPlay, onComplete, completed = 0 }) => {
  const target = 10; // count to 10 for younger children
  const [count, setCount] = useState(0);
  const [showFingers, setShowFingers] = useState(false);

  // speak instructions using speechSynthesis
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      msg.rate = 0.8; // slower for young children
      msg.pitch = 1.2; // higher pitch for kids
      window.speechSynthesis.speak(msg);
    }
  };

  const [announcement, setAnnouncement] = useState('');

  React.useEffect(() => {
    if (sound) speak(`Let's count to ${target} together!`);
  }, [sound]);

  const increment = () => {
    if (onPlay) onPlay();
    setCount(prev => {
      const next = prev + 1;
      if (sound) {
        speak(`${next}`);
        // Add fun sound effects for each number
        if (next === 5) speak('Halfway there!');
        if (next === 10) speak('All done!');
      }
      if (next === target) {
        if (sound) playDing();
        if (onComplete) onComplete();
        setAnnouncement(`🎉 Great job! You counted to ${target}! 🎉`);
        setShowFingers(true);
      }
      return next;
    });
  };
  
  const reset = () => {
    setCount(0);
    setAnnouncement('');
    setShowFingers(false);
  };

  // Generate finger emojis for counting
  const getFingers = (num) => {
    const fingers = ['🖐️', '☝️', '✌️', '🤟', '✋', '👌', '👍', '✊', '👊', '👏'];
    return fingers[num - 1] || '👏';
  };

  return (
    <div className="game-container">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      <h2>🔢 Counting Fun! 🔢</h2>
      {completed > 0 && <div className="score">⭐ You've counted {completed} times!</div>}
      
      <div className="counting-instruction">
        <p>Tap the big button to count with me!</p>
        <button className="game-button" onClick={() => speak(`Let's count to ${target} together!`)}>🔊 Listen</button>
      </div>

      <div className="count-display-container">
        <div className="count-display" aria-live="polite">
          {count}
          {count > 0 && count <= target && (
            <span className="finger-emoji" role="img" aria-label={`Showing ${count} fingers`}>
              {getFingers(count)}
            </span>
          )}
          {count === target && <span className="celebrate"> 🎉</span>}
        </div>
        
        {showFingers && (
          <div className="fingers-row">
            {[...Array(target)].map((_, i) => (
              <span key={i} className="finger-animation">🖐️</span>
            ))}
          </div>
        )}
      </div>

      <div aria-live="assertive" style={{position:'absolute', left:'-10000px'}}>{announcement}</div>
      
      <div className="counting-buttons">
        <button className="count-button" onClick={increment}>
          <span className="button-text">Tap to Count!</span>
          <span className="button-number">+1</span>
        </button>
        <button className="reset-button" onClick={reset}>
          🔄 Start Over
        </button>
      </div>

      <div className="counting-help">
        <p>💡 Tip: Use your fingers to help count!</p>
      </div>
    </div>
  );
};

export default CountingGame;
