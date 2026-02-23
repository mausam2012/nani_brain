import { useState, useEffect, useCallback, useRef } from 'react';

export default function SpotTheMatch({ config, onXpEarn }) {
  const { instruction, items, correctItems, timeLimit } = config;
  // items = ['🐕','🐈','🐟','🌳','🦅','🚗','🐘','🌸']
  // correctItems = ['🐕','🐈','🐟','🦅','🐘'] (the ones to tap)
  const [tapped, setTapped] = useState(new Set());
  const [wrongTaps, setWrongTaps] = useState(new Set());
  const [shaking, setShaking] = useState(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit || 30);
  const [done, setDone] = useState(false);
  const timerRef = useRef(null);

  const correctSet = new Set(correctItems);
  const totalCorrect = correctItems.length;

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setDone(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // Check if all correct items found
  useEffect(() => {
    if (done) return;
    const correctTapped = [...tapped].filter((i) => correctSet.has(i)).length;
    if (correctTapped === totalCorrect) {
      setDone(true);
      clearInterval(timerRef.current);
      onXpEarn(25);
    }
  }, [tapped, done, correctSet, totalCorrect, onXpEarn]);

  const handleTap = useCallback((item) => {
    if (done) return;
    if (tapped.has(item)) return;

    if (correctSet.has(item)) {
      setTapped((prev) => new Set(prev).add(item));
      onXpEarn(3);
    } else {
      setWrongTaps((prev) => new Set(prev).add(item));
      setShaking(item);
      setTimeout(() => setShaking(null), 500);
    }
  }, [done, tapped, correctSet, onXpEarn]);

  const correctTapped = [...tapped].filter((i) => correctSet.has(i)).length;

  return (
    <div className="game-container">
      <div className="game-header">
        <span className="game-label">{instruction}</span>
        <span className="game-stat game-timer">{timeLeft}s</span>
      </div>
      <p className="game-hint">Found: {correctTapped} / {totalCorrect}</p>

      <div className="spot-grid">
        {items.map((item, i) => {
          const isTapped = tapped.has(item);
          const isWrong = wrongTaps.has(item);
          const isShaking = shaking === item;
          return (
            <button
              key={`${item}-${i}`}
              className={`spot-item ${isTapped ? 'tapped' : ''} ${isWrong ? 'wrong-tap' : ''} ${isShaking ? 'shake' : ''}`}
              onClick={() => handleTap(item)}
              disabled={isTapped}
            >
              {item}
            </button>
          );
        })}
      </div>

      {done && (
        <div className="game-complete-msg">
          {correctTapped === totalCorrect
            ? `Found them all! 🎉`
            : `Time's up! Found ${correctTapped}/${totalCorrect}`}
        </div>
      )}
    </div>
  );
}
