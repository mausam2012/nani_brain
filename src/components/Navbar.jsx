export default function Navbar({ currentPage, setCurrentPage, totalXp, streak }) {
  return (
    <nav className="topnav">
      <div className="nav-brand" onClick={() => setCurrentPage('home')}>
        <span className="brand-icon">⚡</span> BrainSpark
      </div>
      <div className="nav-links">
        {['home', 'activities', 'progress'].map((p) => (
          <button
            key={p}
            className={`nav-btn ${currentPage === p ? 'active' : ''}`}
            onClick={() => setCurrentPage(p)}
          >
            {p === 'home' ? 'Home' : p === 'activities' ? 'Activities' : 'My Progress'}
          </button>
        ))}
      </div>
      <div className="nav-stats">
        <div className="stat-pill" title="Spark Points">
          <span className="stat-icon">✦</span>
          {totalXp} XP
        </div>
        <div className="stat-pill" title="Day Streak">
          <span className="stat-icon">🔥</span>
          {streak}
        </div>
      </div>
    </nav>
  );
}
