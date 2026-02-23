import { useState, useEffect, useCallback } from 'react';

function scramble(word) {
  const letters = word.split('');
  for (let i = letters.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [letters[i], letters[j]] = [letters[j], letters[i]];
  }
  // Ensure it's actually scrambled
  if (letters.join('') === word && word.length > 1) {
    [letters[0], letters[1]] = [letters[1], letters[0]];
  }
  return letters;
}

export default function WordScramble({ config, onXpEarn }) {
  const { words } = config; // [{ word: 'VOLCANO', hint: 'Mountain that erupts' }, ...]
  const [roundIndex, setRoundIndex] = useState(0);
  const [available, setAvailable] = useState([]);
  const [built, setBuilt] = useState([]);
  const [solved, setSolved] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [totalSolved, setTotalSolved] = useState(0);

  const current = words[roundIndex];
  const allDone = roundIndex >= words.length;

  useEffect(() => {
    if (!current) return;
    const letters = scramble(current.word.toUpperCase());
    setAvailable(letters.map((l, i) => ({ letter: l, id: i })));
    setBuilt([]);
    setSolved(false);
    setHintUsed(false);
  }, [roundIndex, current]);

  const handleLetterClick = useCallback((item) => {
    if (solved) return;
    setAvailable((prev) => prev.filter((a) => a.id !== item.id));
    setBuilt((prev) => {
      const next = [...prev, item];
      // Check if complete
      if (next.length === current.word.length) {
        const attempt = next.map((b) => b.letter).join('');
        if (attempt === current.word.toUpperCase()) {
          setSolved(true);
          setTotalSolved((c) => c + 1);
          onXpEarn(hintUsed ? 10 : 15);
        }
      }
      return next;
    });
  }, [solved, current, hintUsed, onXpEarn]);

  const handleBuiltClick = useCallback((item) => {
    if (solved) return;
    setBuilt((prev) => prev.filter((b) => b.id !== item.id));
    setAvailable((prev) => [...prev, item]);
  }, [solved]);

  const handleHint = useCallback(() => {
    if (solved || hintUsed) return;
    setHintUsed(true);
    // Reset and place first letter correctly
    const firstLetter = current.word[0].toUpperCase();
    const allLetters = scramble(current.word.toUpperCase());
    const hintItem = { letter: firstLetter, id: 999 };
    const remaining = [];
    let removed = false;
    allLetters.forEach((l, i) => {
      if (l === firstLetter && !removed) {
        removed = true;
      } else {
        remaining.push({ letter: l, id: i });
      }
    });
    setBuilt([hintItem]);
    setAvailable(remaining);
  }, [solved, hintUsed, current]);

  const handleNext = useCallback(() => {
    setRoundIndex((r) => r + 1);
  }, []);

  const handleClear = useCallback(() => {
    if (solved) return;
    const allItems = [...built, ...available];
    setAvailable(allItems);
    setBuilt([]);
  }, [solved, built, available]);

  if (allDone) {
    return (
      <div className="game-container">
        <div className="game-complete-msg">
          All words unscrambled! You solved {totalSolved}/{words.length} 🎉
        </div>
      </div>
    );
  }

  return (
    <div className="game-container">
      <div className="game-header">
        <span className="game-label">Unscramble the Word!</span>
        <span className="game-stat">{roundIndex + 1} / {words.length}</span>
      </div>
      {current.hint && <p className="game-hint">Hint: {current.hint}</p>}

      {/* Built word area */}
      <div className="scramble-built">
        {Array.from({ length: current.word.length }).map((_, i) => (
          <div
            key={i}
            className={`scramble-slot ${built[i] ? 'filled' : ''} ${solved ? 'solved' : ''}`}
            onClick={() => built[i] && handleBuiltClick(built[i])}
          >
            {built[i]?.letter || ''}
          </div>
        ))}
      </div>

      {/* Available letters */}
      <div className="scramble-available">
        {available.map((item) => (
          <button
            key={item.id}
            className="scramble-letter"
            onClick={() => handleLetterClick(item)}
          >
            {item.letter}
          </button>
        ))}
      </div>

      <div className="game-actions">
        {!solved && (
          <>
            <button className="game-action-btn secondary" onClick={handleClear}>
              Clear
            </button>
            <button className="game-action-btn secondary" onClick={handleHint} disabled={hintUsed}>
              {hintUsed ? 'Hint Used' : 'Hint 💡'}
            </button>
          </>
        )}
        {solved && roundIndex < words.length - 1 && (
          <button className="game-action-btn" onClick={handleNext}>
            Next Word →
          </button>
        )}
      </div>
    </div>
  );
}
