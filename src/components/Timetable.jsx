import React from 'react';
import { FaCheckCircle, FaRegCircle } from 'react-icons/fa';

const Timetable = ({ plan, onSelectDay, activeDay }) => {
  if (!plan) return null;

  return (
    <div className="timetable-container glass-panel">
      <h2 style={{ marginBottom: '0.5rem' }}>{plan.subject} Plan</h2>
      <p className="subtitle">Your {plan.days}-day structured timeline</p>
      
      <div className="timeline">
        {plan.schedule.map((day) => (
          <div 
            key={day.day} 
            className={`timeline-item ${activeDay === day.day ? 'active' : ''}`}
            onClick={() => onSelectDay(day.day)}
          >
            <div className={`status-icon ${day.completed ? 'done' : 'pending'}`}>
              {day.completed ? <FaCheckCircle /> : <FaRegCircle />}
            </div>
            <div className="timeline-day">Day {day.day}</div>
            <div className="timeline-topic">{day.topic}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timetable;
