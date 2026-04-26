import React, { useState } from 'react';
import { FaBook, FaCalendarAlt, FaMagic } from 'react-icons/fa';

const PlannerForm = ({ onGenerate }) => {
  const [subject, setSubject] = useState('');
  const [days, setDays] = useState(7);
  const [notes, setNotes] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (subject && days > 0) {
      onGenerate({ subject, days, notes });
    }
  };

  return (
    <div className="glass-panel">
      <h2 style={{ marginBottom: '1.5rem', fontWeight: 600 }}>Create New Study Plan</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label><FaBook style={{ marginRight: '0.5rem' }} /> Subject</label>
          <input 
            type="text" 
            placeholder="e.g., Biology, World History, React JS" 
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
        </div>
        
        <div className="input-group">
          <label><FaCalendarAlt style={{ marginRight: '0.5rem' }} /> Number of Days</label>
          <input 
            type="number" 
            min="1"
            max="100"
            value={days}
            onChange={(e) => setDays(parseInt(e.target.value))}
            required
          />
        </div>

        <div className="input-group">
          <label>Paste your notes (Optional)</label>
          <textarea 
            rows="5"
            placeholder="Paste raw text, syllabus, or key points here. Our AI will summarize it."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn-primary">
          <FaMagic /> Generate Timetable
        </button>
      </form>
    </div>
  );
};

export default PlannerForm;
