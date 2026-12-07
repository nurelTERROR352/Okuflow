import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './CalendarPage.css';

export default function CalendarPage({ tasks, onToggleTask, lang, t }) {
  const todayStr = new Date().toISOString().split('T')[0];
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(todayStr);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const startOffset = firstDayOfMonth === 0 ? 6 : firstDayOfMonth - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const formatDateStr = (day) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const monthTitle = currentDate.toLocaleDateString(lang === 'ky' ? 'ky-KG' : 'ru-RU', {
    month: 'long',
    year: 'numeric',
  });

  const weekdays =
    lang === 'ky'
      ? ['Дш', 'Шш', 'Шр', 'Бш', 'Жм', 'Иш', 'Жк']
      : ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  const selectedTasks = tasks.filter((item) => item.deadline === selectedDate);

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(d);
  }

  return (
    <div className="calendar-layout">
      <div className="panel-card">
        <div className="calendar-header">
          <h2>{monthTitle}</h2>
          <div className="calendar-nav">
            <button className="icon-toggle-btn" onClick={prevMonth} aria-label="Previous month">
              <ChevronLeft size={18} />
            </button>
            <button className="icon-toggle-btn" onClick={nextMonth} aria-label="Next month">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="calendar-weekdays">
          {weekdays.map((day) => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className="calendar-grid">
          {cells.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="calendar-cell empty" />;
            }
            const dateStr = formatDateStr(day);
            const dayTasks = tasks.filter((item) => item.deadline === dateStr);
            const isSelected = dateStr === selectedDate;
            const isToday = dateStr === todayStr;

            return (
              <button
                key={dateStr}
                className={`calendar-cell ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedDate(dateStr)}
              >
                <span className={`calendar-day-num ${isToday ? 'today' : ''}`}>{day}</span>
                <div className="calendar-dots">
                  {dayTasks.map((tk) => (
                    <span
                      key={tk.id}
                      className={`calendar-dot ${tk.completed ? 'done' : ''}`}
                      title={tk.title}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="panel-card">
        <h3>
          {t.select_date_tasks} ({selectedDate})
        </h3>
        {selectedTasks.length === 0 ? (
          <p className="empty-state">{t.no_tasks_date}</p>
        ) : (
          <div className="selected-day-tasks">
            {selectedTasks.map((task) => (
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
                    <span className="task-item-meta">{task.subject}</span>
                  </div>
                </div>
                <span className={`priority-badge priority-${task.priority}`}>{task.priority}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
