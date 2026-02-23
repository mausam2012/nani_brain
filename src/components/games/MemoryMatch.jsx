import { useState, useEffect, useCallback } from 'react';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function MemoryMatch({ config, onXpEarn }) {
  const { pairs } = config; // [{ a: '🌋', b: 'Volcano' }, ...]
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState(new Set());
  const [moves, setMoves] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const deck = [];
    pairs.forEach((p, i) => {
      deck.push({ id: `a-${i}`, pairId: i, display: p.a, side: 'a' });
      deck.push({ id: `b-${i}`, pairId: i, display: p.b, side: 'b' });
    });
    setCards(shuffle(deck));
  }, [pairs]);

  const handleFlip = useCallback((card) => {
    if (done) return;
    if (matched.has(card.pairId)) return;
    if (flipped.length >= 2) return;
    if (flipped.length === 1 && flipped[0].id === card.id) return;

    const newFlipped = [...flipped, card];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = newFlipped;
      if (a.pairId === b.pairId) {
        // Match found
        const newMatched = new Set(matched);
        newMatched.add(a.pairId);
        setMatched(newMatched);
        setTimeout(() => setFlipped([]), 400);
        if (newMatched.size === pairs.length) {
          setDone(true);
          const bonus = moves < pairs.length * 2 ? 30 : 20;
          onXpEarn(bonus);
        } else {
          onXpEarn(5);
        }
      } else {
        // No match — flip back
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }, [flipped, matched, done, moves, pairs, onXpEarn]);

  const isFlipped = (card) =>
    matched.has(card.pairId) || flipped.some((f) => f.id === card.id);

  const cols = pairs.length <= 4 ? 4 : pairs.length <= 6 ? 4 : 6;

  return (
    <div className="game-container">
      <div className="game-header">
        <span className="game-label">Match the Pairs!</span>
        <span className="game-stat">Moves: {moves}</span>
      </div>
      <div className="memory-grid" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cards.map((card) => (
          <button
            key={card.id}
            className={`memory-card ${isFlipped(card) ? 'flipped' : ''} ${matched.has(card.pairId) ? 'matched' : ''}`}
            onClick={() => handleFlip(card)}
          >
            <div className="memory-card-inner">
              <div className="memory-card-front">?</div>
              <div className="memory-card-back">{card.display}</div>
            </div>
          </button>
        ))}
      </div>
      {done && (
        <div className="game-complete-msg">
          All matched in {moves} moves! 🎉
        </div>
      )}
    </div>
  );
}
