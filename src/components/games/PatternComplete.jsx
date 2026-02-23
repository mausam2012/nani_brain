import { useState, useCallback } from 'react';

export default function PatternComplete({ config, onXpEarn }) {
  const { rounds } = config;
  // rounds = [{ sequence: ['2','4','6','8','?'], options: ['9','10','12','14'], correctIndex: 1 }, ...]
  const [roundIndex, setRoundIndex] = useState(0);
  const [answered, setAnswered] = useState(null);
  const [totalCorrect, setTotalCorrect] = useState(0);

  const current = rounds[roundIndex];
  const allDone = roundIndex >= rounds.length;

  const handleAnswer = useCallback((optIdx) => {
    if (answered !== null) return;
    setAnswered(optIdx);
    if (optIdx === current.correctIndex) {
      setTotalCorrect((c) => c + 1);
      onXpEarn(15);
    }
  }, [answered, current, onXpEarn]);

  const handleNext = useCallback(() => {
    setRoundIndex((r) => r + 1);
    setAnswered(null);
  }, []);

  if (allDone) {
    return (
      <div className="game-container">
        <div className="game-complete-msg">
          Patterns complete! {totalCorrect}/{rounds.length} correct 🧠
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div className="game-header">
        <span className="game-label">Complete the Pattern!</span>
        <span className="game-stat">{roundIndex + 1} / {rounds.length}</span>
      </div>

      {/* Sequence display */}
      <div className="pattern-sequence">
        {current.sequence.map((item, i) => (
          <div
            key={i}
            className={`pattern-item ${item === '?' ? 'mystery' : ''}`}
          >
            {item === '?' ? (
              answered !== null ? current.options[current.correctIndex] : '?'
            ) : item}
          </div>
        ))}
      </div>

      {/* Options */}
      <div className="pattern-options">
        {current.options.map((opt, i) => {
          let cls = 'pattern-option';
          if (answered !== null) {
            if (i === current.correctIndex) cls += ' correct';
            else if (i === answered) cls += ' wrong';
          }
          return (
            <button
              key={i}
              className={cls}
              onClick={() => handleAnswer(i)}
              disabled={answered !== null}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {answered !== null && (
        <div className="game-actions">
          {answered === current.correctIndex ? (
            <div className="game-feedback correct">Correct! +15 XP 🎉</div>
          ) : (
            <div className="game-feedback wrong">
              The answer was: {current.options[current.correctIndex]}
            </div>
          )}
          {roundIndex < rounds.length - 1 && (
            <button className="game-action-btn" onClick={handleNext} style={{ marginTop: '0.5rem' }}>
              Next Pattern →
            </button>
          )}
        </div>
      )}
    </div>
  );
}
