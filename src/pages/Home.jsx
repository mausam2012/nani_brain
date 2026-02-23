import { REALMS } from '../data/activities';

export default function Home({ onGoActivities, onFilterRealm }) {
  return (
    <div className="page-section">
      <div className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Your Brain is a<br />
            <span className="gradient-text">Superpower</span>
          </h1>
          <p className="hero-sub">
            Pick a Spark Session. Learn something amazing in 20–30 minutes.<br />
            No boring lectures — just adventures, puzzles, and real discoveries.
          </p>
          <button className="cta-btn pulse" onClick={onGoActivities}>
            Launch a Spark Session ⚡
          </button>
        </div>
        <div className="hero-visual">
          <div className="orbit-ring">
            {REALMS.map((r, i) => (
              <div key={r.id} className={`orbit-item o${i + 1}`} title={r.name}>
                {r.emoji}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="realms-preview">
        <h2 className="section-title">Choose Your Realm</h2>
        <div className="realms-grid">
          {REALMS.map((r) => (
            <div
              key={r.id}
              className="realm-card"
              style={{ '--accent': r.color }}
              onClick={() => onFilterRealm(r.id)}
            >
              <div className="realm-icon">{r.emoji}</div>
              <h3>{r.name}</h3>
              <p>
                {r.id === 'science' && 'Experiments & discoveries'}
                {r.id === 'words' && 'Language & storytelling'}
                {r.id === 'math' && 'Puzzles & patterns'}
                {r.id === 'art' && 'Create & imagine'}
                {r.id === 'code' && 'Logic & programming'}
                {r.id === 'history' && 'Time-travel & explore'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
