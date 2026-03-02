import React from 'react';
import './Game.css';

const Settings = ({ onHome, soundOn, toggleSound, highContrast, toggleContrast, stats }) => {
  const totalCompleted = stats.counting.completed + stats.shapes.completed + stats.compare.completed;
  const totalCorrect = stats.compare.correct;
  const totalPlays = stats.counting.plays + stats.shapes.plays + stats.compare.plays;

  // Calculate achievement badges
  const getAchievements = () => {
    const achievements = [];
    
    if (totalCompleted >= 10) achievements.push({ name: 'Super Star', emoji: '⭐', color: '#FFD700' });
    if (totalCorrect >= 20) achievements.push({ name: 'Math Whiz', emoji: '🧠', color: '#00B894' });
    if (stats.counting.completed >= 5) achievements.push({ name: 'Number Ninja', emoji: '🐵', color: '#FF6B6B' });
    if (stats.shapes.completed >= 5) achievements.push({ name: 'Shape Master', emoji: '🟦', color: '#74B9FF' });
    if (stats.compare.completed >= 5) achievements.push({ name: 'Size Scout', emoji: '⚖️', color: '#FD79A8' });
    if (totalPlays >= 25) achievements.push({ name: 'Learning Legend', emoji: '🏆', color: '#FDCB6E' });
    
    return achievements;
  };

  const achievements = getAchievements();

  const playCelebrationSound = () => {
    try {
      const context = new (window.AudioContext || window.webkitAudioContext)();
      const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
      notes.forEach((freq, i) => {
        setTimeout(() => {
          const o = context.createOscillator();
          const g = context.createGain();
          o.connect(g);
          g.connect(context.destination);
          o.type = 'sine';
          o.frequency.setValueAtTime(freq, context.currentTime);
          o.start();
          g.gain.setValueAtTime(0.1, context.currentTime);
          g.gain.exponentialRampToValueAtTime(0.01, context.currentTime + 0.2);
          setTimeout(() => o.stop(), 200);
        }, i * 100);
      });
      setTimeout(() => context.close(), 1000);
    } catch (e) {}
  };

  const speakStats = () => {
    if ('speechSynthesis' in window) {
      const msg = new SpeechSynthesisUtterance(
        `You have completed ${totalCompleted} games, got ${totalCorrect} answers correct, and played ${totalPlays} times. Great job!`
      );
      msg.rate = 0.9;
      msg.pitch = 1.2;
      window.speechSynthesis.speak(msg);
    }
  };

  const resetProgress = () => {
    if (window.confirm('Are you sure you want to reset all progress? This will clear your achievements and stats.')) {
      localStorage.removeItem('maths1-5-stats');
      playCelebrationSound();
      // Refresh the page to update stats
      setTimeout(() => window.location.reload(), 500);
    }
  };

  return (
    <div className="game-container settings-game">
      <button className="home-link" onClick={onHome}>🏠 Home</button>
      
      {/* Header */}
      <h2 className="game-title">Magic Settings 🎩</h2>
      
      {/* Stats Overview */}
      <div className="stats-overview">
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <div className="stat-label">Total Completed</div>
            <div className="stat-value">{totalCompleted}</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <div className="stat-label">Correct Answers</div>
            <div className="stat-value">{totalCorrect}</div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🎮</div>
          <div className="stat-content">
            <div className="stat-label">Total Plays</div>
            <div className="stat-value">{totalPlays}</div>
          </div>
        </div>
      </div>

      {/* Individual Game Stats */}
      <div className="game-stats">
        <h3>Game Progress</h3>
        <div className="game-stat-row">
          <div className="game-stat-item counting-stat">
            <span className="game-emoji">🐵</span>
            <span className="game-name">Counting</span>
            <span className="game-progress">{stats.counting.completed}/{stats.counting.plays}</span>
          </div>
          
          <div className="game-stat-item shapes-stat">
            <span className="game-emoji">🦜</span>
            <span className="game-name">Shapes</span>
            <span className="game-progress">{stats.shapes.completed}/{stats.shapes.plays}</span>
          </div>
          
          <div className="game-stat-item comparison-stat">
            <span className="game-emoji">🐘</span>
            <span className="game-name">Comparison</span>
            <span className="game-progress">{stats.compare.correct}/{stats.compare.plays}</span>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="achievements-section">
        <h3>Achievements 🏆</h3>
        {achievements.length > 0 ? (
          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <div className="achievement-emoji">{achievement.emoji}</div>
                <div className="achievement-name">{achievement.name}</div>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-achievements">
            <div className="no-achievements-emoji">🎯</div>
            <div className="no-achievements-text">
              Keep playing to earn achievements! Complete 5 games to get your first badge.
            </div>
          </div>
        )}
      </div>

      {/* Settings Controls */}
      <div className="settings-controls">
        <div className="setting-item">
          <label className="setting-label">
            <span className="setting-icon">🔊</span>
            Sound Effects
          </label>
          <button 
            className={`setting-toggle ${soundOn ? 'on' : 'off'}`}
            onClick={toggleSound}
          >
            {soundOn ? 'ON' : 'OFF'}
          </button>
        </div>
        
        <div className="setting-item">
          <label className="setting-label">
            <span className="setting-icon">👁️</span>
            High Contrast
          </label>
          <button 
            className={`setting-toggle ${highContrast ? 'on' : 'off'}`}
            onClick={toggleContrast}
          >
            {highContrast ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button 
          className="action-button stats-button"
          onClick={speakStats}
        >
          📢 Tell Me My Stats
        </button>
        
        <button 
          className="action-button reset-button"
          onClick={resetProgress}
        >
          🔄 Reset Progress
        </button>
      </div>

      {/* Tips for Parents */}
      <div className="parent-tips">
        <h3>For Parents & Teachers</h3>
        <div className="tip-content">
          <p>💡 <strong>Learning Tips:</strong> Encourage your child to play for 10-15 minutes daily for best results.</p>
          <p>🎯 <strong>Progress Tracking:</strong> Check achievements regularly to celebrate milestones.</p>
          <p>🎧 <strong>Audio Settings:</strong> Use headphones for better sound experience.</p>
          <p>✨ <strong>Accessibility:</strong> High contrast mode helps children with visual needs.</p>
        </div>
      </div>
    </div>
  );
};

export default Settings;