import { useState, useEffect, useRef, useCallback } from 'react';
import MemoryMatch from '../components/games/MemoryMatch';
import DragSort from '../components/games/DragSort';
import WordScramble from '../components/games/WordScramble';
import ColorMixer from '../components/games/ColorMixer';
import PatternComplete from '../components/games/PatternComplete';
import SpotTheMatch from '../components/games/SpotTheMatch';
import DrawingCanvas from '../components/games/DrawingCanvas';
import '../components/games/games.css';

const CIRCUMFERENCE = 2 * Math.PI * 54; // matches SVG r=54

const GAME_COMPONENTS = {
  memory: MemoryMatch,
  dragSort: DragSort,
  wordScramble: WordScramble,
  colorMixer: ColorMixer,
  patternComplete: PatternComplete,
  spotTheMatch: SpotTheMatch,
  drawing: DrawingCanvas,
};

export default function Player({ activity, onExit, onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [sessionXp, setSessionXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [quizAnswered, setQuizAnswered] = useState({});
  const [challengeValues, setChallengeValues] = useState({});
  const [timeLeft, setTimeLeft] = useState(activity.duration * 60);
  const [timerRunning, setTimerRunning] = useState(true);
  const timerRef = useRef(null);

  const totalSeconds = activity.duration * 60;
  const step = activity.steps[stepIndex];
  const isLast = stepIndex === activity.steps.length - 1;

  // Timer
  useEffect(() => {
    if (!timerRunning || timeLeft <= 0) return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [timerRunning, timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const progress = 1 - timeLeft / totalSeconds;
  const dashOffset = CIRCUMFERENCE * (1 - progress);
  const timerClass = timeLeft < 60 ? 'danger' : timeLeft < totalSeconds * 0.2 ? 'warning' : '';

  const handleXpEarn = useCallback((xp) => {
    setSessionXp((x) => x + xp);
  }, []);

  const handleQuizAnswer = useCallback((optIdx) => {
    if (quizAnswered[stepIndex] !== undefined) return;
    const correct = optIdx === step.quiz.correctIndex;
    setQuizAnswered((prev) => ({ ...prev, [stepIndex]: optIdx }));
    if (correct) {
      setSessionXp((x) => x + 20);
      setCorrectCount((c) => c + 1);
    }
  }, [quizAnswered, stepIndex, step]);

  const handleChallengeChange = useCallback((val) => {
    setChallengeValues((prev) => ({ ...prev, [stepIndex]: val }));
  }, [stepIndex]);

  const handleChallengeSubmit = useCallback(() => {
    if (challengeValues[stepIndex]?.trim()) {
      setSessionXp((x) => x + 15);
    }
  }, [challengeValues, stepIndex]);

  const handleNext = useCallback(() => {
    if (isLast) {
      setTimerRunning(false);
      clearInterval(timerRef.current);
      const baseXp = activity.xp;
      const bonusXp = sessionXp;
      onComplete(activity.id, baseXp + bonusXp, correctCount);
    } else {
      setStepIndex((i) => i + 1);
      setSessionXp((x) => x + 10);
    }
  }, [isLast, activity, sessionXp, correctCount, onComplete]);

  const handlePrev = useCallback(() => {
    if (stepIndex > 0) setStepIndex((i) => i - 1);
  }, [stepIndex]);

  const renderContent = (html) => {
    const processed = html.replace(/\n/g, '<br/>');
    return <div className="step-text" dangerouslySetInnerHTML={{ __html: processed }} />;
  };

  // Render interactive game component
  const renderInteractive = () => {
    if (!step.interactive) return null;
    const { type, config } = step.interactive;
    const GameComponent = GAME_COMPONENTS[type];
    if (!GameComponent) return null;
    return (
      <GameComponent
        key={`${stepIndex}-${type}`}
        config={config}
        onXpEarn={handleXpEarn}
      />
    );
  };

  return (
    <div className="page-section">
      <div className="player-wrapper">
        {/* Top bar */}
        <div className="player-top">
          <button className="back-btn" onClick={onExit}>← Back</button>
          <div className="timer-display">
            <svg className="timer-ring" viewBox="0 0 120 120">
              <circle className="timer-track" cx="60" cy="60" r="54" />
              <circle
                className={`timer-fill ${timerClass}`}
                cx="60" cy="60" r="54"
                style={{ strokeDasharray: CIRCUMFERENCE, strokeDashoffset: dashOffset }}
              />
            </svg>
            <span className="timer-text">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
          <div className="player-xp">
            <span className="stat-icon">✦</span> {sessionXp} XP
          </div>
        </div>

        {/* Content */}
        <div className="activity-content" key={stepIndex}>
          <h2 className="step-title">{step.title}</h2>
          {renderContent(step.content)}

          {step.funFact && (
            <div className="fun-fact">
              <div className="fun-fact-label">Fun Fact</div>
              {step.funFact}
            </div>
          )}

          {/* Interactive game */}
          {renderInteractive()}

          {step.quiz && (
            <div className="quiz-section">
              <div className="quiz-question">{step.quiz.question}</div>
              <div className="quiz-options">
                {step.quiz.options.map((opt, i) => {
                  const answered = quizAnswered[stepIndex] !== undefined;
                  const chosen = quizAnswered[stepIndex] === i;
                  const isCorrect = i === step.quiz.correctIndex;
                  let cls = 'quiz-option';
                  if (answered && chosen && isCorrect) cls += ' selected correct';
                  else if (answered && chosen && !isCorrect) cls += ' selected wrong';
                  else if (answered && isCorrect) cls += ' reveal-correct';
                  return (
                    <button
                      key={i}
                      className={cls}
                      onClick={() => handleQuizAnswer(i)}
                      disabled={answered}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {quizAnswered[stepIndex] !== undefined && (
                <div className={`quiz-feedback ${quizAnswered[stepIndex] === step.quiz.correctIndex ? 'correct' : 'wrong'}`}>
                  {quizAnswered[stepIndex] === step.quiz.correctIndex
                    ? '✓ Correct! +20 XP'
                    : `✗ Not quite!`}
                  <br />
                  {step.quiz.explanation}
                </div>
              )}
            </div>
          )}

          {step.challenge && (
            <div className="challenge-area">
              <div className="quiz-question">{step.challenge.prompt}</div>
              <textarea
                className="challenge-input"
                placeholder={step.challenge.placeholder}
                value={challengeValues[stepIndex] || ''}
                onChange={(e) => handleChallengeChange(e.target.value)}
              />
              <button className="challenge-submit" onClick={handleChallengeSubmit}>
                Submit +15 XP
              </button>
            </div>
          )}
        </div>

        {/* Step nav */}
        <div className="step-nav">
          <button className="step-btn" onClick={handlePrev} disabled={stepIndex === 0}>
            ← Previous
          </button>
          <div className="step-dots">
            {activity.steps.map((_, i) => (
              <span
                key={i}
                className={`step-dot ${i === stepIndex ? 'active' : ''} ${i < stepIndex ? 'done' : ''}`}
              />
            ))}
          </div>
          <button
            className={`step-btn ${isLast ? 'finish-btn' : ''}`}
            onClick={handleNext}
          >
            {isLast ? 'Finish ✓' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
}
