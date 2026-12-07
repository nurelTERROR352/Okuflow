import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Flame } from 'lucide-react';
import './FocusMode.css';

const WORK_SECONDS = 25 * 60;
const BREAK_SECONDS = 5 * 60;

export default function FocusMode({ focusSessions, onCompleteSession, t }) {
  const [mode, setMode] = useState('work'); // work | break
  const [secondsLeft, setSecondsLeft] = useState(WORK_SECONDS);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          if (mode === 'work') {
            onCompleteSession();
            setMode('break');
            return BREAK_SECONDS;
          } else {
            setMode('work');
            return WORK_SECONDS;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, mode, onCompleteSession]);

  const switchMode = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setSecondsLeft(newMode === 'work' ? WORK_SECONDS : BREAK_SECONDS);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(mode === 'work' ? WORK_SECONDS : BREAK_SECONDS);
  };

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const seconds = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="focus-wrapper">
      <div className="panel-card focus-card">
        <h2>{t.focus_timer}</h2>

        <div className="mode-switcher">
          <button
            className={`mode-tab ${mode === 'work' ? 'active' : ''}`}
            onClick={() => switchMode('work')}
          >
            {t.work_session}
          </button>
          <button
            className={`mode-tab ${mode === 'break' ? 'active' : ''}`}
            onClick={() => switchMode('break')}
          >
            {t.short_break}
          </button>
        </div>

        <div className="timer-circle">
          <span className="timer-digits">
            {minutes}:{seconds}
          </span>
        </div>

        <div className="timer-controls">
          <button className="btn-primary" onClick={() => setIsRunning(!isRunning)}>
            {isRunning ? <Pause size={18} /> : <Play size={18} />}
            <span>{isRunning ? t.pause : t.start}</span>
          </button>
          <button className="btn-secondary" onClick={handleReset}>
            <RotateCcw size={18} />
            <span>{t.reset}</span>
          </button>
        </div>

        <div className="sessions-badge">
          <Flame size={18} color="var(--primary)" />
          <span>
            {t.completed_today} <strong>{focusSessions}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
