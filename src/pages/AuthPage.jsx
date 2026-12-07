import React, { useState } from 'react';
import { GraduationCap, LogIn, UserPlus } from 'lucide-react';
import './AuthPage.css';

export default function AuthPage({ users, onLogin, onRegister }) {
  const [mode, setMode] = useState(users.length > 0 ? 'login' : 'register');
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    const cleanGrade = grade.trim();

    if (!cleanName) {
      setError('Введите имя ученика');
      return;
    }
    if (password.length < 4) {
      setError('Пароль должен содержать минимум 4 символа');
      return;
    }

    const alreadyExists = users.some(
      (u) => u.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (alreadyExists) {
      setError('Аккаунт с таким именем уже существует. Выберите «Вход».');
      return;
    }

    onRegister({ name: cleanName, grade: cleanGrade, password });
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanName = name.trim();
    if (!cleanName || !password) {
      setError('Введите имя и пароль');
      return;
    }

    const found = users.find(
      (u) =>
        u.name.toLowerCase() === cleanName.toLowerCase() && u.password === password
    );

    if (!found) {
      setError('Неверное имя или пароль');
      return;
    }

    onLogin(found.id);
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="brand-icon">
            <GraduationCap size={22} />
          </div>
          <span>OkuFlow</span>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          {mode === 'login'
            ? 'Войдите в свой аккаунт, чтобы продолжить обучение и увидеть свой рейтинг.'
            : 'Создайте аккаунт ученика — ваши задачи, тесты, фокус-сессии и рейтинг сохранятся в браузере.'}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            Вход
          </button>
          <button
            type="button"
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            Регистрация
          </button>
        </div>

        {error && <div className="auth-error">{error}</div>}

        {mode === 'register' ? (
          <form className="auth-form" onSubmit={handleRegisterSubmit}>
            <div className="form-group">
              <label>Имя ученика</label>
              <input
                type="text"
                className="form-control"
                placeholder="Например: Nurel"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Класс / Курс (необязательно)</label>
              <input
                type="text"
                className="form-control"
                placeholder="Например: 9 class"
                value={grade}
                onChange={(e) => setGrade(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Пароль (мин. 4 символа)</label>
              <input
                type="password"
                className="form-control"
                placeholder="••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '6px' }}>
              <UserPlus size={18} />
              <span>Создать аккаунт и начать</span>
            </button>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label>Имя ученика</label>
              <input
                type="text"
                className="form-control"
                placeholder="Введите имя аккаунта"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Пароль</label>
              <input
                type="password"
                className="form-control"
                placeholder="Введите пароль"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '6px' }}>
              <LogIn size={18} />
              <span>Войти в аккаунт</span>
            </button>
          </form>
        )}

        {users.length > 0 && (
          <div className="existing-accounts">
            <span>Зарегистрированные профили на этом устройстве:</span>
            <div className="account-chips">
              {users.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  className="account-chip"
                  onClick={() => {
                    setMode('login');
                    setName(u.name);
                    setError('');
                  }}
                >
                  {u.name} {u.grade ? `(${u.grade})` : ''}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}