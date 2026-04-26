import React from 'react';
import { FaRobot, FaArrowLeft } from 'react-icons/fa';

const NotesSummary = ({ dayData, onBack }) => {
  return (
    <div className="study-module glass-panel">
      <div className="module-header">
        <button className="btn-icon" onClick={onBack}>
          <FaArrowLeft />
        </button>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FaRobot color="var(--primary)" /> AI Summary: Day {dayData.day}
        </h2>
        <div style={{ width: '24px' }}></div>
      </div>

      <h3 style={{ marginBottom: '1rem', color: 'var(--accent)' }}>{dayData.topic}</h3>
      
      <div className="notes-content">
        {dayData.summary}
      </div>
    </div>
  );
};

export default NotesSummary;
