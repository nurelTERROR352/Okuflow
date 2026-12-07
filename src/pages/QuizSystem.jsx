import React, { useState } from 'react';
import { Plus, Play, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import { SUBJECTS } from '../data/initialData';
import './QuizSystem.css';

export default function QuizSystem({ quizzes, onAddQuiz, onSaveResult, t }) {
  const [mode, setMode] = useState('list'); // list | take | result | create
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [lastResult, setLastResult] = useState(null);

  // Quiz builder state
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState(SUBJECTS[0]);
  const [newQuestions, setNewQuestions] = useState([
    { question: '', options: ['', '', '', ''], correctIndex: 0 },
  ]);

  const startQuiz = (quiz) => {
    setActiveQuiz(quiz);
    setCurrentQIndex(0);
    setAnswers([]);
    setMode('take');
  };

  const selectOption = (optionIndex) => {
    const updated = [...answers];
    updated[currentQIndex] = optionIndex;
    setAnswers(updated);
  };

  const handleNextOrFinish = () => {
    if (currentQIndex < activeQuiz.questions.length - 1) {
      setCurrentQIndex(currentQIndex + 1);
    } else {
      let score = 0;
      activeQuiz.questions.forEach((q, idx) => {
        if (answers[idx] === q.correctIndex) score += 1;
      });
      const total = activeQuiz.questions.length;
      const percentage = Math.round((score / total) * 100);
      const resultObj = {
        id: `res-${Date.now()}`,
        quizId: activeQuiz.id,
        quizTitle: activeQuiz.title,
        subject: activeQuiz.subject,
        score,
        total,
        percentage,
        date: new Date().toISOString().split('T')[0],
      };
      onSaveResult(resultObj);
      setLastResult(resultObj);
      setMode('result');
    }
  };

  const handleAddQuestionField = () => {
    setNewQuestions([
      ...newQuestions,
      { question: '', options: ['', '', '', ''], correctIndex: 0 },
    ]);
  };

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const validQuestions = newQuestions
      .filter((q) => q.question.trim() && q.options.every((opt) => opt.trim()))
      .map((q, i) => ({ id: `cq-${Date.now()}-${i}`, ...q }));

    if (validQuestions.length === 0) return;

    onAddQuiz({
      id: `q-${Date.now()}`,
      title: newTitle,
      subject: newSubject,
      questions: validQuestions,
    });
    setNewTitle('');
    setNewQuestions([{ question: '', options: ['', '', '', ''], correctIndex: 0 }]);
    setMode('list');
  };

  if (mode === 'take' && activeQuiz) {
    const currentQ = activeQuiz.questions[currentQIndex];
    const selectedOpt = answers[currentQIndex];

    return (
      <div className="quiz-runner">
        <div className="panel-card">
          <div className="quiz-header-bar">
            <span className="subject-tag">{activeQuiz.subject}</span>
            <span className="quiz-meta">
              {currentQIndex + 1} / {activeQuiz.questions.length}
            </span>
          </div>

          <h2 style={{ marginTop: '14px', fontSize: '1.2rem' }}>{currentQ.question}</h2>

          <div className="quiz-options">
            {currentQ.options.map((opt, idx) => (
              <button
                key={idx}
                className={`quiz-option-btn ${selectedOpt === idx ? 'selected' : ''}`}
                onClick={() => selectOption(idx)}
              >
                {opt}
              </button>
            ))}
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginTop: '22px',
            }}
          >
            <button className="btn-secondary" onClick={() => setMode('list')}>
              {t.cancel}
            </button>
            <button
              className="btn-primary"
              disabled={selectedOpt === undefined}
              onClick={handleNextOrFinish}
            >
              {currentQIndex === activeQuiz.questions.length - 1
                ? t.finish_quiz
                : t.next_question}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'result' && activeQuiz && lastResult) {
    return (
      <div className="quiz-runner">
        <div className="panel-card">
          <h2>{t.quiz_results}</h2>
          <p style={{ fontSize: '1.35rem', fontWeight: 700, color: 'var(--primary)', margin: '10px 0' }}>
            {t.score}: {lastResult.score} / {lastResult.total} ({lastResult.percentage}%)
          </p>

          {activeQuiz.questions.map((q, idx) => {
            const isCorrect = answers[idx] === q.correctIndex;
            return (
              <div key={q.id} className={`review-item ${isCorrect ? 'correct' : 'wrong'}`}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 600 }}>
                  {isCorrect ? (
                    <CheckCircle size={18} color="var(--primary)" />
                  ) : (
                    <XCircle size={18} color="var(--danger)" />
                  )}
                  <span>{q.question}</span>
                </div>
                <p style={{ fontSize: '0.86rem', marginTop: '6px' }}>
                  Ваш ответ: <strong>{q.options[answers[idx]] || '—'}</strong>
                  {!isCorrect && (
                    <>
                      {' '}
                      • Правильный ответ: <strong>{q.options[q.correctIndex]}</strong>
                    </>
                  )}
                </p>
              </div>
            );
          })}

          <div style={{ marginTop: '20px' }}>
            <button className="btn-primary" onClick={() => setMode('list')}>
              <ArrowLeft size={16} />
              <span>{t.back_to_quizzes}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'create') {
    return (
      <form className="quiz-runner panel-card" onSubmit={handleCreateSubmit}>
        <h2>{t.create_quiz}</h2>
        <div className="form-group">
          <label>{t.title}</label>
          <input
            type="text"
            className="form-control"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>{t.subject}</label>
          <select
            className="form-control"
            value={newSubject}
            onChange={(e) => setNewSubject(e.target.value)}
          >
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        {newQuestions.map((q, qIdx) => (
          <div key={qIdx} className="builder-question-box">
            <strong>Вопрос #{qIdx + 1}</strong>
            <input
              type="text"
              className="form-control"
              placeholder="Текст вопроса"
              required
              value={q.question}
              onChange={(e) => {
                const copy = [...newQuestions];
                copy[qIdx].question = e.target.value;
                setNewQuestions(copy);
              }}
            />
            {q.options.map((opt, optIdx) => (
              <div key={optIdx} className="builder-option-row">
                <input
                  type="radio"
                  name={`correct-${qIdx}`}
                  checked={q.correctIndex === optIdx}
                  onChange={() => {
                    const copy = [...newQuestions];
                    copy[qIdx].correctIndex = optIdx;
                    setNewQuestions(copy);
                  }}
                />
                <input
                  type="text"
                  className="form-control"
                  placeholder={`Вариант ${optIdx + 1}`}
                  required
                  value={opt}
                  onChange={(e) => {
                    const copy = [...newQuestions];
                    copy[qIdx].options[optIdx] = e.target.value;
                    setNewQuestions(copy);
                  }}
                />
              </div>
            ))}
          </div>
        ))}

        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <button type="button" className="btn-secondary" onClick={handleAddQuestionField}>
            <Plus size={16} />
            <span>+ Вопрос</span>
          </button>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button type="button" className="btn-secondary" onClick={() => setMode('list')}>
              {t.cancel}
            </button>
            <button type="submit" className="btn-primary">
              {t.save_task}
            </button>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="quiz-page">
      <div className="quiz-header-bar">
        <p style={{ color: 'var(--text-muted)' }}>
          Проверяйте знания по предметам и отслеживайте прогресс
        </p>
        <button className="btn-primary" onClick={() => setMode('create')}>
          <Plus size={17} />
          <span>{t.create_quiz}</span>
        </button>
      </div>

      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <div key={quiz.id} className="quiz-card">
            <div>
              <span className="subject-tag">{quiz.subject}</span>
              <h3>{quiz.title}</h3>
              <p className="quiz-meta" style={{ marginTop: '6px' }}>
                Вопросов: {quiz.questions.length}
              </p>
            </div>
            <button className="btn-primary" onClick={() => startQuiz(quiz)}>
              <Play size={16} />
              <span>{t.take_quiz}</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
