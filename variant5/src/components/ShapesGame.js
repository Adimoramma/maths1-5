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

// shapes for young children - simpler and more familiar
const shapes = [
  ['circle', '🔵', 'Round like a ball'],
  ['square', '🟦', 'Four sides, all the same'],
  ['triangle', '🔺', 'Three sides, pointy top'],
  ['star', '⭐', 'Twinkle in the sky'],
  ['heart', '❤️', 'Love shape'],
  ['oval', '⚪', 'Like an egg'],
  ['diamond', '♦️', 'Sparkly shape'],
  ['rectangle', '🟨', 'Long and short sides'],
];

const ShapesGame = ({ onHome, sound = true, onPlay, onComplete, completed = 0 }) => {
  const [current, setCurrent] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [options, setOptions] = useState([]);
  const [showHint, setShowHint] = useState(false);

  const makeOptions = (idx) => {
    const correct = shapes[idx][0];
    const others = shapes.map(s => s[0]).filter(n => n !== correct);
    // pick two random other names
    const choices = [];
    while (choices.length < 2) {
      const pick = others[Math.floor(Math.random() * others.length)];
      if (!choices.includes(pick)) choices.push(pick);
    }
    const array = [...choices, correct];
    // shuffle
    return array.sort(() => Math.random() - 0.5);
  };

  React.useEffect(() => {
    setOptions(makeOptions(current));
    setShowHint(false);
  }, [current]);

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
      speak(`What shape is this?`);
      setTimeout(() => speak(shapes[current][2]), 1000); // Give hint after 1 second
    }
  }, [current, sound]);

  const next = () => {
    if (onPlay) onPlay();
    const nextIdx = (current + 1) % shapes.length;
    setCurrent(nextIdx);
    if (nextIdx === 0 && onComplete) onComplete();
  };

  const giveHint = () => {
    setShowHint(true);
    if (sound) speak(`It's a ${shapes[current][0]}. Try again!`);
  };

  return (
    <div className="game-container">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      {completed > 0 && <div className="score">⭐ You've found {completed} shapes!</div>}
      
      <div className="shape-instruction">
        <h2>🌈 Shape Party! 🌈</h2>
        <p>Look at the picture and tap the right name!</p>
        <button className="game-button" onClick={() => speak(`What shape is this? ${shapes[current][2]}`)}>🔊 Listen</button>
      </div>

      <div className="shape-display" aria-label={shapes[current][0]} role="img">
        <span className="shape-emoji">{shapes[current][1]}</span>
      </div>
      
      <div className="shape-name">
        <p className="shape-description">{shapes[current][2]}</p>
      </div>

      <div aria-live="assertive" style={{position:'absolute', left:'-10000px'}}>{announcement}</div>
      
      <div className="options-container">
        {options.map((opt) => (
          <button 
            key={opt} 
            className="game-button" 
            onClick={() => {
              if (opt === shapes[current][0]) {
                if (sound) playClick();
                setAnnouncement(`🎉 Great job! That's a ${opt}! 🎉`);
                setTimeout(next, 1000); // Move to next after celebration
              } else {
                setAnnouncement(`Try again! Look at the picture.`);
                if (sound) speak(`Try again!`);
              }
            }}
            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
          >
            {opt.charAt(0).toUpperCase() + opt.slice(1)}
          </button>
        ))}
      </div>

      {!showHint && (
        <button className="hint-button" onClick={giveHint}>
          💡 Need Help?
        </button>
      )}

      {showHint && (
        <div className="hint-display">
          <p>💡 Hint: It starts with "{shapes[current][0].charAt(0).toUpperCase()}"</p>
        </div>
      )}
    </div>
  );
};

export default ShapesGame;
