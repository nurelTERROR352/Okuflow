import React, { useState } from 'react';
import { Search, Plus, Pencil, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { SUBJECTS } from '../data/initialData';
import './TaskManager.css';

const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 };

export default function TaskManager({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onToggleTask,
  t,
}) {
  const today = new Date().toISOString().split('T')[0];

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');
  const [sortBy, setSortBy] = useState('deadline');

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    subject: SUBJECTS[0],
    deadline: today,
    priority: 'medium',
  });

  const openCreateForm = () => {
    setEditingId(null);
    setFormData({
      title: '',
      description: '',
      subject: SUBJECTS[0],
      deadline: today,
      priority: 'medium',
    });
    setIsFormOpen(true);
  };

  const openEditForm = (task) => {
    setEditingId(task.id);
    setFormData({
      title: task.title,
      description: task.description,
      subject: task.subject,
      deadline: task.deadline,
      priority: task.priority,
    });
    setIsFormOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    if (editingId) {
      onUpdateTask(editingId, formData);
    } else {
      onAddTask(formData);
    }
    setIsFormOpen(false);
    setEditingId(null);
  };

  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && !task.completed) ||
        (statusFilter === 'completed' && task.completed);
      const matchesSubject = subjectFilter === 'all' || task.subject === subjectFilter;
      return matchesSearch && matchesStatus && matchesSubject;
    })
    .sort((a, b) => {
      if (sortBy === 'priority') {
        return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      }
      return a.deadline.localeCompare(b.deadline);
    });

  const priorityLabel = (p) => {
    if (p === 'high') return t.priority_high;
    if (p === 'medium') return t.priority_medium;
    return t.priority_low;
  };

  return (
    <div className="tasks-page">
      <div className="tasks-toolbar">
        <div className="search-box">
          <Search size={17} className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder={t.search_tasks}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-controls">
          {['all', 'active', 'completed'].map((status) => (
            <button
              key={status}
              className={`filter-pill ${statusFilter === status ? 'active' : ''}`}
              onClick={() => setStatusFilter(status)}
            >
              {status === 'all'
                ? t.filter_all
                : status === 'active'
                ? t.filter_active
                : t.filter_completed}
            </button>
          ))}

          <select
            className="select-control"
            value={subjectFilter}
            onChange={(e) => setSubjectFilter(e.target.value)}
          >
            <option value="all">{t.subject}: {t.filter_all}</option>
            {SUBJECTS.map((subj) => (
              <option key={subj} value={subj}>
                {subj}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="deadline">{t.sort_deadline}</option>
            <option value="priority">{t.sort_priority}</option>
          </select>

          <button className="btn-primary" onClick={openCreateForm}>
            <Plus size={17} />
            <span>{t.add_task}</span>
          </button>
        </div>
      </div>

      {isFormOpen && (
        <form className="panel-card task-form-card" onSubmit={handleSubmit}>
          <h3>{editingId ? t.edit_task : t.add_task}</h3>
          <div className="form-group">
            <label>{t.title}</label>
            <input
              type="text"
              className="form-control"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>{t.description}</label>
            <textarea
              rows={2}
              className="form-control"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="task-form-grid">
            <div className="form-group">
              <label>{t.subject}</label>
              <select
                className="form-control"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              >
                {SUBJECTS.map((subj) => (
                  <option key={subj} value={subj}>
                    {subj}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>{t.deadline}</label>
              <input
                type="date"
                className="form-control"
                required
                value={formData.deadline}
                onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{t.priority}</label>
              <select
                className="form-control"
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
              >
                <option value="high">{t.priority_high}</option>
                <option value="medium">{t.priority_medium}</option>
                <option value="low">{t.priority_low}</option>
              </select>
            </div>
          </div>

          <div className="task-form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsFormOpen(false)}
            >
              {t.cancel}
            </button>
            <button type="submit" className="btn-primary">
              {t.save_task}
            </button>
          </div>
        </form>
      )}

      <div className="tasks-grid">
        {filteredTasks.length === 0 ? (
          <div className="panel-card">
            <p className="empty-state">{t.all_caught_up}</p>
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div key={task.id} className="task-card">
              <div className="task-card-main">
                <input
                  type="checkbox"
                  className="task-checkbox"
                  style={{ marginTop: '4px' }}
                  checked={task.completed}
                  onChange={() => onToggleTask(task.id)}
                />
                <div className="task-card-body">
                  <h4 className={task.completed ? 'done' : ''}>{task.title}</h4>
                  {task.description && <p>{task.description}</p>}
                  <div className="task-tags">
                    <span className="subject-tag">{task.subject}</span>
                    <span className={`priority-badge priority-${task.priority}`}>
                      {priorityLabel(task.priority)}
                    </span>
                    <span className="deadline-tag">
                      <CalendarIcon size={13} />
                      {task.deadline}
                    </span>
                  </div>
                </div>
              </div>

              <div className="task-card-actions">
                <button
                  className="icon-action-btn"
                  onClick={() => openEditForm(task)}
                  title={t.edit_task}
                >
                  <Pencil size={17} />
                </button>
                <button
                  className="icon-action-btn delete"
                  onClick={() => onDeleteTask(task.id)}
                  title="Delete"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
