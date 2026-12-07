import React, { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import TaskManager from './pages/TaskManager';
import CalendarPage from './pages/CalendarPage';
import QuizSystem from './pages/QuizSystem';
import Analytics from './pages/Analytics';
import FocusMode from './pages/FocusMode';
import SettingsPage from './pages/SettingsPage';
import Leaderboard from './pages/Leaderboard';
import AuthPage from './pages/AuthPage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { INITIAL_TASKS, INITIAL_QUIZZES } from './data/initialData';
import { TRANSLATIONS } from './utils/translations';

export default function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [users, setUsers] = useLocalStorage('okuflow_users', []);
  const [currentUserId, setCurrentUserId] = useLocalStorage('okuflow_current_user_id', null);
  const [theme, setTheme] = useLocalStorage('okuflow_theme', 'light');
  const [lang, setLang] = useLocalStorage('okuflow_lang', 'ru');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const currentUser = users.find((u) => u.id === currentUserId) || null;
  const t = TRANSLATIONS[lang] || TRANSLATIONS.ru;

  const updateCurrentUser = (updaterFn) => {
    if (!currentUserId) return;
    setUsers((prevUsers) =>
      prevUsers.map((user) => {
        if (user.id !== currentUserId) return user;
        return typeof updaterFn === 'function' ? updaterFn(user) : { ...user, ...updaterFn };
      })
    );
  };

  const handleRegister = ({ name, grade, password }) => {
    const newUser = {
      id: `user-${Date.now()}`,
      name,
      grade,
      password,
      tasks: INITIAL_TASKS,
      quizzes: INITIAL_QUIZZES,
      quizResults: [],
      focusSessions: 0,
    };
    setUsers((prev) => [...prev, newUser]);
    setCurrentUserId(newUser.id);
    setActivePage('dashboard');
  };

  const handleLogin = (userId) => {
    setCurrentUserId(userId);
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setIsSidebarOpen(false);
  };

  if (!currentUser) {
    return (
      <AuthPage
        users={users}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    );
  }

  const tasks = currentUser.tasks || [];
  const quizzes = currentUser.quizzes || [];
  const quizResults = currentUser.quizResults || [];
  const focusSessions = currentUser.focusSessions || 0;
  const profile = { name: currentUser.name, grade: currentUser.grade || '' };

  const handleAddTask = (taskData) => {
    const newTask = { id: `t-${Date.now()}`, completed: false, ...taskData };
    updateCurrentUser((u) => ({ ...u, tasks: [newTask, ...(u.tasks || [])] }));
  };

  const handleUpdateTask = (taskId, updatedData) => {
    updateCurrentUser((u) => ({
      ...u,
      tasks: (u.tasks || []).map((task) =>
        task.id === taskId ? { ...task, ...updatedData } : task
      ),
    }));
  };

  const handleDeleteTask = (taskId) => {
    updateCurrentUser((u) => ({
      ...u,
      tasks: (u.tasks || []).filter((task) => task.id !== taskId),
    }));
  };

  const handleToggleTask = (taskId) => {
    updateCurrentUser((u) => ({
      ...u,
      tasks: (u.tasks || []).map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      ),
    }));
  };

  const handleAddQuiz = (newQuiz) => {
    updateCurrentUser((u) => ({ ...u, quizzes: [newQuiz, ...(u.quizzes || [])] }));
  };

  const handleSaveQuizResult = (result) => {
    updateCurrentUser((u) => ({
      ...u,
      quizResults: [result, ...(u.quizResults || [])],
    }));
  };

  const handleCompleteFocusSession = () => {
    updateCurrentUser((u) => ({
      ...u,
      focusSessions: (u.focusSessions || 0) + 1,
    }));
  };

  const handleUpdateProfile = (nextProfile) => {
    updateCurrentUser((u) => ({
      ...u,
      name: nextProfile.name,
      grade: nextProfile.grade,
    }));
  };

  const handleResetDemo = () => {
    updateCurrentUser((u) => ({
      ...u,
      tasks: INITIAL_TASKS,
      quizzes: INITIAL_QUIZZES,
      quizResults: [],
      focusSessions: 0,
    }));
  };

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return (
          <Dashboard
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onNavigate={setActivePage}
            focusSessions={focusSessions}
            userName={profile.name}
            t={t}
          />
        );
      case 'tasks':
        return (
          <TaskManager
            tasks={tasks}
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
            onToggleTask={handleToggleTask}
            t={t}
          />
        );
      case 'calendar':
        return <CalendarPage tasks={tasks} onToggleTask={handleToggleTask} lang={lang} t={t} />;
      case 'quizzes':
        return (
          <QuizSystem
            quizzes={quizzes}
            onAddQuiz={handleAddQuiz}
            onSaveResult={handleSaveQuizResult}
            t={t}
          />
        );
      case 'analytics':
        return (
          <Analytics
            tasks={tasks}
            quizResults={quizResults}
            focusSessions={focusSessions}
            t={t}
          />
        );
      case 'focus':
        return (
          <FocusMode
            focusSessions={focusSessions}
            onCompleteSession={handleCompleteFocusSession}
            t={t}
          />
        );
      case 'leaderboard':
        return <Leaderboard users={users} currentUserId={currentUser.id} t={t} />;
      case 'settings':
        return (
          <SettingsPage
            profile={profile}
            onUpdateProfile={handleUpdateProfile}
            theme={theme}
            onSetTheme={setTheme}
            lang={lang}
            onSetLang={setLang}
            onResetDemo={handleResetDemo}
            t={t}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        profile={profile}
        onLogout={handleLogout}
        t={t}
      />

      <div className="app-main">
        <Header
          activePage={activePage}
          onOpenSidebar={() => setIsSidebarOpen(true)}
          onQuickAddTask={() => setActivePage('tasks')}
          theme={theme}
          onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          lang={lang}
          t={t}
        />
        <main className="app-content">{renderPage()}</main>
      </div>
    </div>
  );
}