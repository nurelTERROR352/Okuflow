import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
} from 'recharts';
import { CheckCircle2, Award, Flame, Target } from 'lucide-react';
import StatCard from '../components/common/StatCard';
import { WEEKLY_ACTIVITY } from '../data/initialData';
import './Analytics.css';

export default function Analytics({ tasks, quizResults, focusSessions, t }) {
  const completedCount = tasks.filter((item) => item.completed).length;
  const totalCount = tasks.length;
  const completionRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const avgQuizScore =
    quizResults.length > 0
      ? Math.round(
          quizResults.reduce((acc, item) => acc + item.percentage, 0) / quizResults.length
        )
      : 0;

  return (
    <div className="analytics-page">
      <div className="stats-grid">
        <StatCard
          label={t.completed_tasks}
          value={`${completedCount} / ${totalCount}`}
          subtext={`${completionRate}%`}
          icon={CheckCircle2}
        />
        <StatCard
          label={t.quiz_results}
          value={`${avgQuizScore}%`}
          subtext={`${quizResults.length} тестов`}
          icon={Award}
        />
        <StatCard
          label={t.focus_sessions}
          value={focusSessions}
          subtext={`${focusSessions * 25} мин`}
          icon={Flame}
        />
        <StatCard
          label={t.overall_progress}
          value={`${completionRate}%`}
          subtext="OkuFlow Score"
          icon={Target}
        />
      </div>

      <div className="analytics-charts-grid">
        <div className="panel-card">
          <h3>{t.weekly_productivity}</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={WEEKLY_ACTIVITY}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="day" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip />
                <Bar dataKey="completed" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="panel-card">
          <h3>{t.focus_sessions} (мин / день)</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_ACTIVITY}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="day" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="focusMins"
                  stroke="#10b981"
                  fill="rgba(16, 185, 129, 0.18)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="panel-card">
        <h3>{t.quiz_results}</h3>
        {quizResults.length === 0 ? (
          <p className="empty-state">—</p>
        ) : (
          <div className="quiz-history-list">
            {quizResults.map((res) => (
              <div key={res.id} className="quiz-history-row">
                <div>
                  <strong>{res.quizTitle}</strong>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {res.subject} • {res.date}
                  </p>
                </div>
                <span className="priority-badge priority-low">
                  {res.score}/{res.total} ({res.percentage}%)
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
