import React, { useState } from 'react';
import PlannerForm from './components/PlannerForm';
import Timetable from './components/Timetable';
import NotesSummary from './components/NotesSummary';
import DailyQuiz from './components/DailyQuiz';
import BotAssistant from './components/BotAssistant';

function App() {
  const [studyPlan, setStudyPlan] = useState(null);
  const [activeDay, setActiveDay] = useState(null);
  const [view, setView] = useState('planner'); // 'planner', 'summary', 'quiz'

  const generateMockPlan = (subject, days) => {
    const schedule = Array.from({ length: days }, (_, i) => ({
      day: i + 1,
      topic: `Core Principles of ${subject} - Part ${i + 1}`,
      completed: false,
      summary: `Here is your AI-generated summary for Day ${i + 1} of ${subject}:\n\n- The fundamental aspects of this topic are crucial for understanding the broader subject.\n- Make sure to review the terminology introduced in this section.\n- Key formulas and theories from this part will be tested in the quiz.\n- Practice active recall to solidify this knowledge.\n\nGreat job sticking to your study schedule!`,
    }));

    return { subject, days, schedule };
  };

  const handleGeneratePlan = ({ subject, days }) => {
    const plan = generateMockPlan(subject, days);
    setStudyPlan(plan);
    setActiveDay(null);
    setView('planner');
  };

  const handleSelectDay = (day) => {
    setActiveDay(day);
    setView('summary');
  };

  const handleCompleteDay = () => {
    const updatedPlan = {
      ...studyPlan,
      schedule: studyPlan.schedule.map(d => 
        d.day === activeDay ? { ...d, completed: true } : d
      )
    };
    setStudyPlan(updatedPlan);
    setView('planner');
  };

  return (
    <div className="app-container">
      <header>
        <h1>NeuralNet Study Bot</h1>
        <p className="subtitle">Your AI-powered personal learning assistant</p>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
        {/* Left Column or Full Width if no plan */}
        <div style={{ maxWidth: studyPlan ? '100%' : '600px', margin: studyPlan ? '0' : '0 auto' }}>
          {!studyPlan && <PlannerForm onGenerate={handleGeneratePlan} />}
          
          {studyPlan && view === 'planner' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              <div>
                <PlannerForm onGenerate={handleGeneratePlan} />
              </div>
              <Timetable 
                plan={studyPlan} 
                onSelectDay={handleSelectDay}
                activeDay={activeDay}
              />
            </div>
          )}

          {studyPlan && view === 'summary' && activeDay && (
            <div>
              <NotesSummary 
                dayData={studyPlan.schedule.find(d => d.day === activeDay)}
                onBack={() => setView('planner')}
              />
              <button className="btn-primary" onClick={() => setView('quiz')}>
                Take Day {activeDay} Quiz
              </button>
            </div>
          )}

          {studyPlan && view === 'quiz' && activeDay && (
            <DailyQuiz 
              dayData={studyPlan.schedule.find(d => d.day === activeDay)}
              onComplete={handleCompleteDay}
            />
          )}
        </div>
      </main>

      <BotAssistant />
    </div>
  );
}

export default App;
