import { useState, useCallback } from 'react';

function colorDistance(r1, g1, b1, r2, g2, b2) {
  return Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2);
}

export default function ColorMixer({ config, onXpEarn }) {
  const { targets } = config;
  // targets = [{ name: 'Orange', r: 255, g: 165, b: 0 }, ...]
  const [roundIndex, setRoundIndex] = useState(0);
  const [r, setR] = useState(128);
  const [g, setG] = useState(128);
  const [b, setB] = useState(128);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(null);

  const current = targets[roundIndex];
  const allDone = roundIndex >= targets.length;

  const handleCheck = useCallback(() => {
    const dist = colorDistance(r, g, b, current.r, current.g, current.b);
    let pts = 0;
    if (dist < 30) pts = 25;
    else if (dist < 60) pts = 15;
    else if (dist < 100) pts = 10;
    else pts = 5;
    setScore(pts);
    setChecked(true);
    onXpEarn(pts);
  }, [r, g, b, current, onXpEarn]);

  const handleNext = useCallback(() => {
    setRoundIndex((i) => i + 1);
    setR(128);
    setG(128);
    setB(128);
    setChecked(false);
    setScore(null);
  }, []);

  if (allDone) {
    return (
      <div className="game-container">
        <div className="game-complete-msg">All colors mixed! 🎨</div>
      </div>
    );
  }

  const mixedColor = `rgb(${r}, ${g}, ${b})`;
  const targetColor = `rgb(${current.r}, ${current.g}, ${current.b})`;

  return (
    <div className="game-container">
      <div className="game-header">
        <span className="game-label">Mix the Color: {current.name}!</span>
        <span className="game-stat">{roundIndex + 1} / {targets.length}</span>
      </div>

      <div className="color-mixer-display">
        <div className="color-preview-box">
          <div className="color-preview" style={{ background: mixedColor }}>
            <span>Your Mix</span>
          </div>
          <div className="color-preview target" style={{ background: targetColor }}>
            <span>Target</span>
          </div>
        </div>
      </div>

      <div className="color-sliders">
        <div className="color-slider-row">
          <span className="slider-label" style={{ color: '#ef4444' }}>R</span>
          <input
            type="range" min="0" max="255" value={r}
            onChange={(e) => setR(+e.target.value)}
            className="color-range red"
            disabled={checked}
          />
          <span className="slider-val">{r}</span>
        </div>
        <div className="color-slider-row">
          <span className="slider-label" style={{ color: '#22c55e' }}>G</span>
          <input
            type="range" min="0" max="255" value={g}
            onChange={(e) => setG(+e.target.value)}
            className="color-range green"
            disabled={checked}
          />
          <span className="slider-val">{g}</span>
        </div>
        <div className="color-slider-row">
          <span className="slider-label" style={{ color: '#3b82f6' }}>B</span>
          <input
            type="range" min="0" max="255" value={b}
            onChange={(e) => setB(+e.target.value)}
            className="color-range blue"
            disabled={checked}
          />
          <span className="slider-val">{b}</span>
        </div>
      </div>

      <div className="game-actions">
        {!checked && (
          <button className="game-action-btn" onClick={handleCheck}>
            Check My Mix ✓
          </button>
        )}
        {checked && (
          <>
            <div className="game-complete-msg" style={{ marginBottom: '0.75rem' }}>
              {score >= 25 ? 'Perfect match! 🎯' : score >= 15 ? 'Very close! 👏' : score >= 10 ? 'Getting there! 🤔' : 'Keep practicing! 💪'}
              {' '}+{score} XP
            </div>
            {roundIndex < targets.length - 1 && (
              <button className="game-action-btn" onClick={handleNext}>
                Next Color →
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
