import React, { useState } from 'react';
import { FaTrophy, FaRedo } from 'react-icons/fa';

const DailyQuiz = ({ dayData, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Mock Quiz Data
  const quizQuestions = [
    {
      question: `What is the core concept of ${dayData.topic}?`,
      options: [
        `It represents the foundational layer of ${dayData.subject}.`,
        `It is an outdated concept.`,
        `It only applies to theoretical models.`,
        `None of the above.`
      ],
      answer: 0
    },
    {
      question: `How does ${dayData.topic} impact overall understanding?`,
      options: [
        `It has no real impact.`,
        `It connects all other topics together.`,
        `It causes confusion if not studied properly.`,
        `It simplifies complex theorems.`
      ],
      answer: 1
    }
  ];

  const handleOptionSelect = (index) => {
    if (selectedOption !== null) return; // Prevent double answering
    
    setSelectedOption(index);
    const correct = index === quizQuestions[currentQuestion].answer;
    setIsCorrect(correct);
    
    if (correct) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsCorrect(null);
    setScore(0);
    setShowResult(false);
  };

  if (showResult) {
    return (
      <div className="study-module glass-panel" style={{ textAlign: 'center' }}>
        <FaTrophy style={{ fontSize: '4rem', color: 'var(--accent)', marginBottom: '1rem' }} />
        <h2>Quiz Completed!</h2>
        <p className="subtitle" style={{ margin: '1rem 0 2rem' }}>
          You scored {score} out of {quizQuestions.length}
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <button className="btn-primary" onClick={resetQuiz} style={{ width: 'auto' }}>
            <FaRedo /> Retake Quiz
          </button>
          <button className="btn-primary" onClick={onComplete} style={{ width: 'auto', background: 'var(--success)' }}>
            Complete Day
          </button>
        </div>
      </div>
    );
  }

  const q = quizQuestions[currentQuestion];

  return (
    <div className="study-module glass-panel">
      <div className="module-header">
        <h2>Quick Quiz</h2>
        <span className="subtitle">Question {currentQuestion + 1}/{quizQuestions.length}</span>
      </div>

      <div className="quiz-question">
        {q.question}
      </div>

      <div className="quiz-options">
        {q.options.map((option, index) => {
          let className = 'quiz-option';
          if (selectedOption !== null) {
            if (index === q.answer) className += ' correct';
            else if (index === selectedOption) className += ' wrong';
          }

          return (
            <button 
              key={index}
              className={className}
              onClick={() => handleOptionSelect(index)}
              disabled={selectedOption !== null}
            >
              {option}
            </button>
          );
        })}
      </div>

      {isCorrect !== null && (
        <div className={`quiz-feedback ${isCorrect ? 'success' : 'error'}`}>
          {isCorrect ? 'Correct! Well done.' : 'Incorrect. The right answer is highlighted above.'}
        </div>
      )}
    </div>
  );
};

export default DailyQuiz;
