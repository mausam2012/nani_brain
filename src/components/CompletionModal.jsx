import { useEffect, useRef } from 'react';

const CONFETTI_COLORS = ['#a78bfa', '#6ee7b7', '#fbbf24', '#f9a8d4', '#93c5fd', '#fdba74'];

export default function CompletionModal({ activityName, xpEarned, correctAnswers, funFact, onClose }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Spawn confetti pieces
    const el = containerRef.current;
    if (!el) return;
    for (let i = 0; i < 40; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.top = `${Math.random() * 30}%`;
      piece.style.background = CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)];
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.transform = `rotate(${Math.random() * 360}deg)`;
      el.appendChild(piece);
    }
    return () => {
      while (el.firstChild) el.removeChild(el.firstChild);
    };
  }, []);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="confetti-burst" ref={containerRef} />
        <div className="modal-icon">🎉</div>
        <h2>Spark Complete!</h2>
        <p>{activityName}</p>
        <div className="modal-stats">
          <div>
            <span className="modal-stat-val">{xpEarned}</span>
            <span className="modal-stat-label">XP Earned</span>
          </div>
          <div>
            <span className="modal-stat-val">{correctAnswers}</span>
            <span className="modal-stat-label">Correct Answers</span>
          </div>
        </div>
        {funFact && <p className="modal-fact">💡 {funFact}</p>}
        <button className="cta-btn" onClick={onClose}>
          Awesome! ⚡
        </button>
      </div>
    </div>
  );
}
