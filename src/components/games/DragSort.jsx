import { useState, useCallback } from 'react';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function DragSort({ config, onXpEarn }) {
  const { items, instruction } = config; // items = correct order: ['Mercury', 'Venus', ...]
  const [order, setOrder] = useState(() => shuffle(items));
  const [selected, setSelected] = useState(null);
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [itemStates, setItemStates] = useState({}); // index -> 'correct' | 'wrong'

  const handleSelect = useCallback((index) => {
    if (checked) return;
    if (selected === null) {
      setSelected(index);
    } else {
      // Swap
      const newOrder = [...order];
      [newOrder[selected], newOrder[index]] = [newOrder[index], newOrder[selected]];
      setOrder(newOrder);
      setSelected(null);
    }
  }, [selected, order, checked]);

  const handleCheck = useCallback(() => {
    const states = {};
    let allCorrect = true;
    order.forEach((item, i) => {
      if (item === items[i]) {
        states[i] = 'correct';
      } else {
        states[i] = 'wrong';
        allCorrect = false;
      }
    });
    setItemStates(states);
    setChecked(true);
    setCorrect(allCorrect);
    if (allCorrect) {
      onXpEarn(25);
    }
  }, [order, items, onXpEarn]);

  const handleRetry = useCallback(() => {
    setChecked(false);
    setItemStates({});
    setCorrect(false);
  }, []);

  return (
    <div className="game-container">
      <div className="game-header">
        <span className="game-label">{instruction || 'Put these in the correct order!'}</span>
      </div>
      <p className="game-hint">Tap two items to swap them, then check your order.</p>
      <div className="sort-list">
        {order.map((item, i) => (
          <button
            key={`${item}-${i}`}
            className={`sort-item ${selected === i ? 'selected' : ''} ${itemStates[i] || ''}`}
            onClick={() => handleSelect(i)}
          >
            <span className="sort-number">{i + 1}</span>
            <span className="sort-text">{item}</span>
          </button>
        ))}
      </div>
      <div className="game-actions">
        {!checked && (
          <button className="game-action-btn" onClick={handleCheck}>
            Check Order ✓
          </button>
        )}
        {checked && !correct && (
          <button className="game-action-btn retry" onClick={handleRetry}>
            Try Again ↻
          </button>
        )}
        {checked && correct && (
          <div className="game-complete-msg">Perfect order! 🎉</div>
        )}
      </div>
    </div>
  );
}
