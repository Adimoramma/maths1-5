import React, { useState, useEffect } from 'react';
import './Game.css';

function playClick() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const o = context.createOscillator();
    const g = context.createGain();
    o.connect(g);
    g.connect(context.destination);
    o.type = 'triangle';
    o.frequency.setValueAtTime(660, context.currentTime);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.00001, context.currentTime + 0.2);
    setTimeout(() => context.close(), 300);
  } catch (e) {}
}

function playWrong() {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const o = context.createOscillator();
    const g = context.createGain();
    o.connect(g);
    g.connect(context.destination);
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(220, context.currentTime);
    o.frequency.exponentialRampToValueAtTime(110, context.currentTime + 0.3);
    o.start();
    g.gain.setValueAtTime(0.1, context.currentTime);
    g.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.3);
    setTimeout(() => context.close(), 500);
  } catch (e) {}
}

// Enhanced shapes with more child-friendly options
const shapes = [
  { name: 'circle', emoji: '🔵', color: '#FFD93D' },
  { name: 'square', emoji: '🟦', color: '#74B9FF' },
  { name: 'triangle', emoji: '🔺', color: '#FF6B6B' },
  { name: 'star', emoji: '⭐', color: '#FDCB6E' },
  { name: 'heart', emoji: '❤️', color: '#FD79A8' },
  { name: 'hexagon', emoji: '⬡', color: '#00B894' },
  { name: 'oval', emoji: '⚪', color: '#E17055' },
  { name: 'diamond', emoji: '♦️', color: '#81ECEC' },
  { name: 'pentagon', emoji: '⬟', color: '#74B9FF' },
  { name: 'cross', emoji: '➕', color: '#FF9FF3' },
  { name: 'crescent', emoji: '🌙', color: '#F39C12' },
  { name: 'plus', emoji: '➕', color: '#2D3436' },
  { name: 'spade', emoji: '♠️', color: '#2D3436' },
  { name: 'club', emoji: '♣️', color: '#2D3436' },
  { name: 'arrow', emoji: '➡️', color: '#00B894' },
  { name: 'gear', emoji: '⚙️', color: '#E17055' },
  { name: 'leaf', emoji: '🍃', color: '#00B894' },
  { name: 'drop', emoji: '💧', color: '#74B9FF' },
  { name: 'moon', emoji: '🌑', color: '#F39C12' },
  { name: 'sun', emoji: '🌞', color: '#FFD93D' },
];

const ShapesGame = ({ onHome, sound = true, onPlay, onComplete, completed = 0 }) => {
  const [current, setCurrent] = useState(0);
  const [announcement, setAnnouncement] = useState('');
  const [options, setOptions] = useState([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackType, setFeedbackType] = useState(''); // 'correct' or 'wrong'
  const [floatingShapes, setFloatingShapes] = useState([]);

  const makeOptions = (idx) => {
    const correct = shapes[idx].name;
    const others = shapes.map(s => s.name).filter(n => n !== correct);
    const choices = [];
    while (choices.length < 2) {
      const pick = others[Math.floor(Math.random() * others.length)];
      if (!choices.includes(pick)) choices.push(pick);
    }
    const array = [...choices, correct];
    return array.sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    setOptions(makeOptions(current));
  }, [current]);

  const speak = (text) => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(text);
      msg.rate = 0.9;
      msg.pitch = 1.2;
      window.speechSynthesis.speak(msg);
    }
  };

  useEffect(() => {
    if (sound) speak(`What shape is this?`);
  }, [current, sound]);

  const createFloatingShape = (isCorrect) => {
    const newShape = {
      id: Date.now(),
      emoji: shapes[current].emoji,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20,
      color: isCorrect ? '#00B894' : '#E17055',
      isCorrect
    };
    setFloatingShapes(prev => [...prev, newShape]);
    setTimeout(() => {
      setFloatingShapes(prev => prev.filter(s => s.id !== newShape.id));
    }, 2000);
  };

  const next = () => {
    if (onPlay) onPlay();
    const nextIdx = (current + 1) % shapes.length;
    setCurrent(nextIdx);
    setShowFeedback(false);
    if (nextIdx === 0 && onComplete) onComplete();
  };

  const handleChoice = (opt) => {
    const isCorrect = opt === shapes[current].name;
    
    if (isCorrect) {
      if (sound) playClick();
      setFeedbackType('correct');
      setShowFeedback(true);
      setAnnouncement('Excellent! You found it!');
      createFloatingShape(true);
      setTimeout(() => {
        setShowFeedback(false);
        next();
      }, 1500);
      if (sound) speak(`That's right! This is a ${shapes[current].name}!`);
    } else {
      if (sound) playWrong();
      setFeedbackType('wrong');
      setShowFeedback(true);
      setAnnouncement(`Oops! Try again!`);
      createFloatingShape(false);
      if (sound) speak(`Not quite. This is a ${shapes[current].name}.`);
    }
  };

  return (
    <div className="game-container shapes-game">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      
      {/* Progress badge */}
      {completed > 0 && (
        <div className="progress-badge">
          <span className="badge-icon">⭐</span>
          <span className="badge-text">Shape Master! {completed} times</span>
        </div>
      )}
      
      {/* Floating shapes effect */}
      <div className="floating-shapes">
        {floatingShapes.map(shape => (
          <div
            key={shape.id}
            className={`floating-shape ${shape.isCorrect ? 'correct' : 'wrong'}`}
            style={{
              left: `${shape.x}%`,
              top: `${shape.y}%`,
              color: shape.color,
              animationDelay: '0s'
            }}
          >
            {shape.emoji}
          </div>
        ))}
      </div>

      <h2 className="game-title">Shape Safari! 🦜</h2>
      
      {/* Shape display with enhanced styling */}
      <div className="shape-display" aria-label={shapes[current].name} role="img">
        <span className="shape-emoji large-shape">{shapes[current].emoji}</span>
        <div className="shape-name-label">{shapes[current].name}</div>
      </div>

      {/* Feedback overlay */}
      {showFeedback && (
        <div className={`feedback-overlay ${feedbackType}`}>
          <div className="feedback-text">
            {feedbackType === 'correct' ? '🎉 Perfect!' : '🤔 Try Again!'}
          </div>
        </div>
      )}

      <div aria-live="assertive" style={{ position: 'absolute', left: '-10000px' }}>{announcement}</div>
      
      {/* Options with enhanced styling */}
      <div className="options-container">
        {options.map((opt) => (
          <button 
            key={opt} 
            className="game-button shape-option" 
            onClick={() => handleChoice(opt)}
          >
            <span className="option-text">{opt}</span>
            <span className="option-emoji">
              {shapes.find(s => s.name === opt)?.emoji || '❓'}
            </span>
          </button>
        ))}
      </div>

      {/* Hint button */}
      <button 
        className="hint-button"
        onClick={() => {
          if (sound) speak(`This is a ${shapes[current].name}`);
          setAnnouncement(`Hint: It's a ${shapes[current].name}`);
        }}
      >
        💡 Need a Hint?
      </button>
    </div>
  );
};

export default ShapesGame;