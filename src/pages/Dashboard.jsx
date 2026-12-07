import React from 'react';
import { CheckCircle2, Clock, Flame, BookOpen, Timer, BrainCircuit } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import { WEEKLY_ACTIVITY } from '../data/initialData';
import './Dashboard.css';

export default function Dashboard({ tasks, onToggleTask, onNavigate, focusSessions, userName, t }) {
  const today = new Date().toISOString().split('T')[0];

  const completedCount = tasks.filter((item) => item.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const todaysTasks = tasks.filter((item) => item.deadline === today);
  const upcomingDeadlines = tasks
    .filter((item) => !item.completed && item.deadline >= today)
    .sort((a, b) => a.deadline.localeCompare(b.deadline))
    .slice(0, 5);

  const maxWeekly = Math.max(...WEEKLY_ACTIVITY.map((d) => d.completed), 6);

  const priorityLabel = (p) => {
    if (p === 'high') return t.priority_high;
    if (p === 'medium') return t.priority_medium;
    return t.priority_low;
  };

  return (
    <div className="dashboard">
      <section className="welcome-banner">
        <div className="welcome-text">
          <h2>
            {t.welcome_back}, {(userName || 'Ученик').trim()}!
          </h2>
          <p>
            {t.due_today_sub} {todaysTasks.filter((item) => !item.completed).length}
          </p>
        </div>
        {/* ... */}
      </section>

      <section className="stats-grid">
        <StatCard
          label={t.completed_tasks}
          value={`${completedCount}/${totalCount}`}
          subtext={`${completionRate}%`}
          icon={CheckCircle2}
        />
        <StatCard
          label={t.due_today}
          value={todaysTasks.length}
          subtext={`${todaysTasks.filter((item) => item.completed).length} ✓`}
          icon={Clock}
        />
        <StatCard
          label={t.focus_sessions}
          value={focusSessions}
          subtext="25 min Pomodoro"
          icon={Flame}
        />
        <StatCard
          label={t.active_subjects}
          value={new Set(tasks.map((item) => item.subject)).size}
          subtext="OkuFlow"
          icon={BookOpen}
        />
      </section>

      <section className="dashboard-grid">
        <div className="panel-card">
          <div className="panel-header">
            <h3>{t.upcoming_deadlines}</h3>
            <button className="link-btn" onClick={() => onNavigate('tasks')}>
              {t.view_all_tasks}
            </button>
          </div>

          {upcomingDeadlines.length === 0 ? (
            <p className="empty-state">{t.all_caught_up}</p>
          ) : (
            <div className="dashboard-task-list">
              {upcomingDeadlines.map((task) => (
                <div key={task.id} className="dashboard-task-item">
                  <div className="task-item-left">
                    <input
                      type="checkbox"
                      className="task-checkbox"
                      checked={task.completed}
                      onChange={() => onToggleTask(task.id)}
                    />
                    <div>
                      <p className={`task-item-title ${task.completed ? 'done' : ''}`}>
                        {task.title}
                      </p>
                      <span className="task-item-meta">
                        {task.subject} • {task.deadline}
                      </span>
                    </div>
                  </div>
                  <span className={`priority-badge priority-${task.priority}`}>
                    {priorityLabel(task.priority)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <h3>{t.weekly_productivity}</h3>
            <button className="link-btn" onClick={() => onNavigate('analytics')}>
              {t.details}
            </button>
          </div>

          <div className="progress-wrapper">
            <div className="progress-labels">
              <span>{t.overall_progress}</span>
              <span>{completionRate}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${completionRate}%` }} />
            </div>
          </div>

          <div className="weekly-bars">
            {WEEKLY_ACTIVITY.map((item) => {
              const heightPercent = Math.round((item.completed / maxWeekly) * 100);
              return (
                <div key={item.day} className="bar-column">
                  <div
                    className="bar-fill"
                    style={{ height: `${heightPercent}%` }}
                    title={`${item.completed}`}
                  />
                  <span className="bar-day">{item.day}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
