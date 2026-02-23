import { useState, useCallback } from 'react';
import './App.css';
import useLocalStorage from './hooks/useLocalStorage';
import ACTIVITIES, { REALMS } from './data/activities';
import Navbar from './components/Navbar';
import Particles from './components/Particles';
import CompletionModal from './components/CompletionModal';
import Home from './pages/Home';
import Activities from './pages/Activities';
import Player from './pages/Player';
import Progress from './pages/Progress';

function getToday() {
  return new Date().toISOString().slice(0, 10);
}

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [activeActivity, setActiveActivity] = useState(null);
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(null);

  // Persisted state
  const [stats, setStats] = useLocalStorage('bs-stats', {
    totalXp: 0,
    sessions: 0,
    streak: 0,
    lastDate: null,
  });
  const [history, setHistory] = useLocalStorage('bs-history', []);
  const [completedIds, setCompletedIds] = useLocalStorage('bs-completed', []);

  const handleGoActivities = useCallback(() => {
    setFilter('all');
    setCurrentPage('activities');
  }, []);

  const handleFilterRealm = useCallback((realm) => {
    setFilter(realm);
    setCurrentPage('activities');
  }, []);

  const handleStartActivity = useCallback((activity) => {
    setActiveActivity(activity);
    setCurrentPage('player');
    window.scrollTo(0, 0);
  }, []);

  const handleExitActivity = useCallback(() => {
    setActiveActivity(null);
    setCurrentPage('activities');
  }, []);

  const handleComplete = useCallback((activityId, xpEarned, correctAnswers) => {
    const activity = ACTIVITIES.find((a) => a.id === activityId);
    const realm = REALMS.find((r) => r.id === activity.realm);
    const today = getToday();

    // Update stats
    setStats((prev) => {
      let newStreak = prev.streak;
      if (prev.lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yStr = yesterday.toISOString().slice(0, 10);
        newStreak = prev.lastDate === yStr ? prev.streak + 1 : 1;
      }
      return {
        totalXp: prev.totalXp + xpEarned,
        sessions: prev.sessions + 1,
        streak: newStreak,
        lastDate: today,
      };
    });

    // Add to history
    setHistory((prev) => [
      ...prev,
      {
        id: activityId,
        title: activity.title,
        emoji: activity.emoji,
        realm: activity.realm,
        realmName: realm?.name || '',
        xp: xpEarned,
        duration: activity.duration,
        date: new Date().toLocaleDateString(),
      },
    ]);

    // Mark completed
    if (!completedIds.includes(activityId)) {
      setCompletedIds((prev) => [...prev, activityId]);
    }

    // Pick a random fun fact from the activity
    const factsInActivity = activity.steps.filter((s) => s.funFact).map((s) => s.funFact);
    const randomFact = factsInActivity.length > 0
      ? factsInActivity[Math.floor(Math.random() * factsInActivity.length)]
      : null;

    setModal({
      activityName: activity.title,
      xpEarned,
      correctAnswers,
      funFact: randomFact,
    });

    setActiveActivity(null);
    setCurrentPage('activities');
  }, [completedIds, setStats, setHistory, setCompletedIds]);

  const handleCloseModal = useCallback(() => setModal(null), []);

  return (
    <>
      <Particles />
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalXp={stats.totalXp}
        streak={stats.streak}
      />

      {currentPage === 'home' && (
        <Home onGoActivities={handleGoActivities} onFilterRealm={handleFilterRealm} />
      )}

      {currentPage === 'activities' && (
        <Activities
          filter={filter}
          setFilter={setFilter}
          onStartActivity={handleStartActivity}
          completedIds={completedIds}
        />
      )}

      {currentPage === 'player' && activeActivity && (
        <Player
          activity={activeActivity}
          onExit={handleExitActivity}
          onComplete={handleComplete}
        />
      )}

      {currentPage === 'progress' && (
        <Progress stats={stats} history={history} />
      )}

      {modal && (
        <CompletionModal
          activityName={modal.activityName}
          xpEarned={modal.xpEarned}
          correctAnswers={modal.correctAnswers}
          funFact={modal.funFact}
          onClose={handleCloseModal}
        />
      )}
    </>
  );
}

export default App;
