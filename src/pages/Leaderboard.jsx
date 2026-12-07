import React from 'react';
import { Trophy, Sparkles } from 'lucide-react';
import './Leaderboard.css';

function calculateUserXp(user) {
  const completedTasks = (user.tasks || []).filter((item) => item.completed).length;
  const focusSessions = user.focusSessions || 0;
  const results = user.quizResults || [];
  const avgQuizScore =
    results.length > 0
      ? Math.round(results.reduce((sum, item) => sum + item.percentage, 0) / results.length)
      : 0;

  return {
    completedTasks,
    focusSessions,
    avgQuizScore,
    xp: completedTasks * 20 + focusSessions * 30 + avgQuizScore * 2,
  };
}

export default function Leaderboard({ users, currentUserId, t }) {
  const entries = users
    .map((user) => {
      const stats = calculateUserXp(user);
      return {
        id: user.id,
        name: user.name,
        grade: user.grade || '',
        isCurrentUser: user.id === currentUserId,
        ...stats,
      };
    })
    .sort((a, b) => b.xp - a.xp);

  const currentEntry = entries.find((item) => item.isCurrentUser);
  const userRank = entries.findIndex((item) => item.isCurrentUser) + 1;
  const userXp = currentEntry ? currentEntry.xp : 0;

  return (
    <div className="leaderboard-page">
      <div className="panel-card leaderboard-header-card">
        <div>
          <h2>{t.leaderboard_title}</h2>
          <p>{t.leaderboard_subtitle}</p>
        </div>
        <div className="xp-pill">
          <Sparkles size={18} />
          <span>
            #{userRank || 1} • {userXp} XP
          </span>
        </div>
      </div>

      <div className="panel-card">
        {entries.length === 0 ? (
          <p className="empty-state">Пока нет зарегистрированных пользователей.</p>
        ) : (
          <div className="leaderboard-list">
            {entries.map((entry, index) => {
              const rank = index + 1;
              const rankClass = rank <= 3 ? `rank-${rank}` : '';

              return (
                <div
                  key={entry.id}
                  className={`leaderboard-row ${entry.isCurrentUser ? 'current-user' : ''}`}
                >
                  <div className="leaderboard-left">
                    <div className={`rank-badge ${rankClass}`}>
                      {rank === 1 ? <Trophy size={16} /> : rank}
                    </div>
                    <div className="leaderboard-user-info">
                      <h4>
                        <span>{entry.name}</span>
                        {entry.isCurrentUser && <span className="you-tag">{t.you_badge}</span>}
                      </h4>
                      <p>{entry.grade || t.student_role}</p>
                    </div>
                  </div>

                  <div className="leaderboard-stats">
                    <div className="leaderboard-metric">
                      <span>{t.completed_tasks}</span>
                      <strong>{entry.completedTasks}</strong>
                    </div>
                    <div className="leaderboard-metric">
                      <span>{t.focus_sessions}</span>
                      <strong>{entry.focusSessions}</strong>
                    </div>
                    <div className="leaderboard-metric">
                      <span>{t.quiz_results}</span>
                      <strong>{entry.avgQuizScore}%</strong>
                    </div>
                    <div className="leaderboard-xp">{entry.xp} XP</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}