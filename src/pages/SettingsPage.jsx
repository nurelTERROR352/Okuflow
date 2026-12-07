import React, { useState, useEffect } from "react";
import { Sun, Moon, Globe, Check } from "lucide-react";
import "./SettingsPage.css";

export default function SettingsPage({
  profile,
  onUpdateProfile,
  theme,
  onSetTheme,
  lang,
  onSetLang,
  onResetDemo,
  t,
}) {
  const [name, setName] = useState(profile.name || "Ученик");
  const [grade, setGrade] = useState(profile.grade || "");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(profile.name || "Ученик");
    setGrade(profile.grade || "");
  }, [profile]);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim() || "Ученик",
      grade: grade.trim(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="settings-wrapper">
      <form className="panel-card settings-section" onSubmit={handleSave}>
        <h3>{t.profile_settings}</h3>

        <div className="form-group">
          <label>{t.student_name}</label>
          <input
            type="text"
            className="form-control"
            placeholder="Ученик"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>{t.student_grade}</label>
          <input
            type="text"
            className="form-control"
            placeholder="Например: 10 класс"
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
          />
        </div>

        {saved && <div className="saved-banner">{t.saved_notice}</div>}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <button type="submit" className="btn-primary">
            <Check size={17} />
            <span>{t.save_settings}</span>
          </button>
          <button type="button" className="btn-danger" onClick={onResetDemo}>
            {t.reset_demo_data}
          </button>
        </div>
      </form>

      <div className="panel-card settings-section">
        <h3>{t.appearance}</h3>
        <div className="option-cards">
          <button
            type="button"
            className={`choice-card ${theme === "light" ? "active" : ""}`}
            onClick={() => onSetTheme("light")}
          >
            <Sun size={18} />
            <span>{t.theme_light}</span>
          </button>
          <button
            type="button"
            className={`choice-card ${theme === "dark" ? "active" : ""}`}
            onClick={() => onSetTheme("dark")}
          >
            <Moon size={18} />
            <span>{t.theme_dark}</span>
          </button>
        </div>
      </div>

      <div className="panel-card settings-section">
        <h3>{t.language}</h3>
        <div className="option-cards">
          <button
            type="button"
            className={`choice-card ${lang === "ru" ? "active" : ""}`}
            onClick={() => onSetLang("ru")}
          >
            <Globe size={18} />
            <span>Русский (RU)</span>
          </button>
          <button
            type="button"
            className={`choice-card ${lang === "ky" ? "active" : ""}`}
            onClick={() => onSetLang("ky")}
          >
            <Globe size={18} />
            <span>Кыргызча (KY)</span>
          </button>
        </div>
      </div>
    </div>
  );
}
