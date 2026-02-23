import ACTIVITIES, { REALMS } from '../data/activities';

export default function Activities({ filter, setFilter, onStartActivity, completedIds }) {
  const filtered = filter === 'all'
    ? ACTIVITIES
    : ACTIVITIES.filter((a) => a.realm === filter);

  return (
    <div className="page-section">
      <div className="activities-header">
        <h2 className="section-title">Spark Sessions</h2>
        <div className="filter-bar">
          <button
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          {REALMS.map((r) => (
            <button
              key={r.id}
              className={`filter-btn ${filter === r.id ? 'active' : ''}`}
              onClick={() => setFilter(r.id)}
            >
              {r.emoji} {r.name}
            </button>
          ))}
        </div>
      </div>

      <div className="activities-grid">
        {filtered.map((a) => {
          const realm = REALMS.find((r) => r.id === a.realm);
          const done = completedIds.includes(a.id);
          return (
            <div
              key={a.id}
              className="activity-card"
              style={{ '--card-accent': realm?.color }}
              onClick={() => onStartActivity(a)}
            >
              {done && <span className="completed-badge">✅</span>}
              <div className="card-top">
                <span className="card-emoji">{a.emoji}</span>
                <span className="card-realm-tag" style={{ color: realm?.color, background: `${realm?.color}20` }}>
                  {realm?.name}
                </span>
              </div>
              <div className="card-title">{a.title}</div>
              <div className="card-desc">{a.desc}</div>
              <div className="card-meta">
                <span>⏱ {a.duration} min</span>
                <span>✦ {a.xp} XP</span>
                <span>👤 Age {a.ageRange}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
