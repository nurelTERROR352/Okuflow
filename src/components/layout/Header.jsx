import React from 'react';
import { Menu, Plus, Sun, Moon } from 'lucide-react';
import './Header.css';

export default function Header({
  activePage,
  onOpenSidebar,
  onQuickAddTask,
  theme,
  onToggleTheme,
  lang,
  t,
}) {
  const pageTitles = {
    dashboard: t.nav_dashboard,
    tasks: t.nav_tasks,
    calendar: t.nav_calendar,
    quizzes: t.nav_quizzes,
    analytics: t.nav_analytics,
    focus: t.nav_focus,
    leaderboard: t.nav_leaderboard,
    settings: t.nav_settings,
  };

  const formattedDate = new Date().toLocaleDateString(lang === 'ky' ? 'ky-KG' : 'ru-RU', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="top-header">
      <div className="header-left">
        <button className="mobile-menu-btn" onClick={onOpenSidebar} aria-label="Open menu">
          <Menu size={22} />
        </button>
        <h1 className="page-title">{pageTitles[activePage] || 'OkuFlow'}</h1>
      </div>

      <div className="header-right">
        <span className="header-date">{formattedDate}</span>
        <button
          className="icon-toggle-btn"
          onClick={onToggleTheme}
          title={theme === 'dark' ? t.theme_light : t.theme_dark}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button className="btn-primary" onClick={onQuickAddTask}>
          <Plus size={17} />
          <span>{t.new_task}</span>
        </button>
      </div>
    </header>
  );
}
