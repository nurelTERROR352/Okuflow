import React from "react";
import {
  LayoutDashboard,
  CheckSquare,
  Calendar,
  HelpCircle,
  BarChart3,
  Timer,
  Settings,
  GraduationCap,
  Trophy,
  LogOut,
  X,
} from "lucide-react";
import "./Sidebar.css";

export default function Sidebar({
  activePage,
  onNavigate,
  isOpen,
  onClose,
  profile,
  t,
  onLogout,
}) {
  const navItems = [
    { id: "dashboard", label: t.nav_dashboard, icon: LayoutDashboard },
    { id: "tasks", label: t.nav_tasks, icon: CheckSquare },
    { id: "calendar", label: t.nav_calendar, icon: Calendar },
    { id: "quizzes", label: t.nav_quizzes, icon: HelpCircle },
    { id: "analytics", label: t.nav_analytics, icon: BarChart3 },
    { id: "focus", label: t.nav_focus, icon: Timer },
    { id: "leaderboard", label: t.nav_leaderboard, icon: Trophy },
    { id: "settings", label: t.nav_settings, icon: Settings },
  ];

  const initials = (profile.name || "ST")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  const handleNavClick = (pageId) => {
    onNavigate(pageId);
    onClose();
  };

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? "open" : ""}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-logo">
            <div className="brand-icon">
              <GraduationCap size={20} />
            </div>
            <span>OkuFlow</span>
          </div>
          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                className={`nav-item ${activePage === item.id ? "active" : ""}`}
                onClick={() => handleNavClick(item.id)}
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="sidebar-footer">
          <div className="student-card">
            <div className="student-avatar">{initials || "У"}</div>
            <div className="student-info">
              <h4>{profile.name}</h4>
              <p>
                {profile.grade
                  ? `${profile.grade} • ${t.student_role}`
                  : t.student_role}
              </p>
            </div>
            <button
              type="button"
              className="icon-action-btn"
              onClick={onLogout}
              title="Выйти из аккаунта"
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
