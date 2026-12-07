import React from 'react';
import './StatCard.css';

export default function StatCard({ label, value, subtext, icon: Icon }) {
  return (
    <div className="stat-card">
      <div>
        <p className="stat-label">{label}</p>
        <h3 className="stat-value">{value}</h3>
        {subtext && <p className="stat-subtext">{subtext}</p>}
      </div>
      {Icon && (
        <div className="stat-icon-box">
          <Icon size={20} />
        </div>
      )}
    </div>
  );
}
