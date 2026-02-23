import { REALMS } from '../data/activities';

export default function Progress({ stats, history }) {
  const totalTime = history.reduce((sum, h) => sum + (h.duration || 0), 0);

  // XP per realm
  const realmXp = {};
  REALMS.forEach((r) => (realmXp[r.id] = 0));
  history.forEach((h) => {
    if (realmXp[h.realm] !== undefined) realmXp[h.realm] += h.xp;
  });
  const maxRealmXp = Math.max(1, ...Object.values(realmXp));

  return (
    <div className="page-section">
      <div className="progress-wrapper">
        <h2 className="section-title">My Learning Journey</h2>
        <div className="progress-stats">
          <div className="prog-card">
            <div className="prog-number">{stats.sessions}</div>
            <div className="prog-label">Sessions Completed</div>
          </div>
          <div className="prog-card">
            <div className="prog-number">{stats.totalXp}</div>
            <div className="prog-label">Total XP</div>
          </div>
          <div className="prog-card">
            <div className="prog-number">{stats.streak}</div>
            <div className="prog-label">Day Streak</div>
          </div>
          <div className="prog-card">
            <div className="prog-number">{totalTime}m</div>
            <div className="prog-label">Time Learned</div>
          </div>
        </div>

        <h3 className="sub-title">Realm Mastery</h3>
        <div className="realm-bars">
          {REALMS.map((r) => (
            <div key={r.id} className="realm-bar-row">
              <div className="realm-bar-label">{r.emoji} {r.name}</div>
              <div className="realm-bar-track">
                <div
                  className="realm-bar-fill"
                  style={{
                    width: `${(realmXp[r.id] / maxRealmXp) * 100}%`,
                    background: r.color,
                  }}
                />
              </div>
              <div className="realm-bar-xp">{realmXp[r.id]} XP</div>
            </div>
          ))}
        </div>

        <h3 className="sub-title">Recently Completed</h3>
        <div className="history-list">
          {history.length === 0 ? (
            <p className="empty-state">No sessions completed yet. Go spark something!</p>
          ) : (
            history.slice().reverse().map((h, i) => (
              <div key={i} className="history-item">
                <div className="history-left">
                  <span className="history-emoji">{h.emoji}</span>
                  <div>
                    <div className="history-name">{h.title}</div>
                    <div className="history-realm">{h.realmName}</div>
                  </div>
                </div>
                <div className="history-right">
                  <div className="history-xp">+{h.xp} XP</div>
                  <div className="history-date">{h.date}</div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
