import React, { useState } from 'react';

function StudyPlanCard({ studyPlanData }) {
  const [expandedDay, setExpandedDay] = useState(0);

  const [defaultData] = useState({
    title: 'Personalized 7-Day Study Plan',
    startDate: '2026-04-12',
    focusAreas: ['Calculus', 'Physics', 'Algebra'],
    totalMinutes: 180,
    dailySchedule: [
      {
        day: 'Day 1 - Monday',
        date: 'Apr 12',
        duration: '30 min',
        topics: ['Derivatives Basics', 'Practice Problems'],
        difficulty: 'medium',
        aiNote: 'Start with fundamentals to build strong foundation',
        completionPercentage: 100,
        completed: true
      },
      {
        day: 'Day 2 - Tuesday',
        date: 'Apr 13',
        duration: '30 min',
        topics: ['Derivative Rules', 'Chain Rule'],
        difficulty: 'medium',
        aiNote: 'Focus on rule application with guided examples',
        completionPercentage: 65,
        completed: false
      },
      {
        day: 'Day 3 - Wednesday',
        date: 'Apr 14',
        duration: '35 min',
        topics: ['Integration Basics', 'Integration by Parts'],
        difficulty: 'hard',
        aiNote: 'Connect integration to derivatives for conceptual understanding',
        completionPercentage: 0,
        completed: false
      },
      {
        day: 'Day 4 - Thursday',
        date: 'Apr 15',
        duration: '30 min',
        topics: ['Newton\'s Laws', 'Force Problems'],
        difficulty: 'medium',
        aiNote: 'Apply physics concepts with real-world scenarios',
        completionPercentage: 0,
        completed: false
      },
      {
        day: 'Day 5 - Friday',
        date: 'Apr 16',
        duration: '35 min',
        topics: ['Quadratic Equations', 'Factorization'],
        difficulty: 'medium',
        aiNote: 'Strengthen algebraic foundations for success',
        completionPercentage: 0,
        completed: false
      },
      {
        day: 'Day 6 - Saturday',
        date: 'Apr 17',
        duration: '30 min',
        topics: ['Mixed Problem Set', 'Review Weak Areas'],
        difficulty: 'hard',
        aiNote: 'Consolidate learning across all weak concepts',
        completionPercentage: 0,
        completed: false
      },
      {
        day: 'Day 7 - Sunday',
        date: 'Apr 18',
        duration: '25 min',
        topics: ['Week Review', 'Assessment Test'],
        difficulty: 'medium',
        aiNote: 'Evaluate progress and plan next week\'s focus',
        completionPercentage: 0,
        completed: false
      }
    ]
  });

  const data = studyPlanData || defaultData;

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return '#999';
    }
  };

  return (
    <div className="study-plan-card card">
      <div className="card-header">
        <h2>📅 AI Study Plan</h2>
        <span className="plan-duration">7 Days</span>
      </div>

      <div className="study-plan-content">
        <div className="plan-summary">
          <div className="summary-item">
            <span className="summary-label">Focus Areas</span>
            <div className="focus-areas">
              {data.focusAreas.map((area, idx) => (
                <span key={idx} className="focus-badge">{area}</span>
              ))}
            </div>
          </div>
          <div className="summary-item">
            <span className="summary-label">Total Commitment</span>
            <span className="summary-value">⏱️ {data.totalMinutes} minutes</span>
          </div>
        </div>

        <div className="daily-schedule">
          {data.dailySchedule.map((dayPlan, index) => (
            <div key={index} className={`day-item ${dayPlan.completed ? 'completed' : ''}`}>
              <div 
                className="day-header"
                onClick={() => setExpandedDay(expandedDay === index ? null : index)}
              >
                <div className="day-left">
                  <div className="day-checkbox">
                    {dayPlan.completed ? '✓' : index + 1}
                  </div>
                  <div className="day-info">
                    <h4>{dayPlan.day}</h4>
                    <span className="day-date">{dayPlan.date}</span>
                  </div>
                </div>

                <div className="day-right">
                  <div className="day-duration">
                    <span style={{ color: getDifficultyColor(dayPlan.difficulty) }}>
                      {dayPlan.difficulty === 'easy' ? '⭐' : 
                       dayPlan.difficulty === 'medium' ? '⭐⭐' : '⭐⭐⭐'}
                    </span>
                    <span className="duration">{dayPlan.duration}</span>
                  </div>
                  <span className="toggle-icon">{expandedDay === index ? '▼' : '▶'}</span>
                </div>
              </div>

              <div className="progress-bar-container">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ 
                      width: `${dayPlan.completionPercentage}%`,
                      backgroundColor: dayPlan.completed ? '#4CAF50' : '#2196F3'
                    }}
                  />
                </div>
                <span className="progress-text">{dayPlan.completionPercentage}%</span>
              </div>

              {expandedDay === index && (
                <div className="day-details">
                  <div className="topics-section">
                    <h5>📚 Topics to Cover:</h5>
                    <ul className="topics-list">
                      {dayPlan.topics.map((topic, idx) => (
                        <li key={idx} className="topic-item">
                          <span className="checkmark">○</span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="ai-note-section">
                    <h5>🤖 AI Recommendation:</h5>
                    <p className="ai-note">{dayPlan.aiNote}</p>
                  </div>

                  <div className="day-actions">
                    {!dayPlan.completed ? (
                      <>
                        <button className="btn-start">
                          ▶️ Start This Session
                        </button>
                        <button className="btn-secondary">
                          📖 View Materials
                        </button>
                      </>
                    ) : (
                      <button className="btn-completed">
                        ✓ Completed - Great Job!
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="study-plan-footer">
        <div className="footer-stats">
          <div className="stat">
            <span className="stat-label">Completed</span>
            <span className="stat-value">1/7 days</span>
          </div>
          <div className="stat">
            <span className="stat-label">Time Invested</span>
            <span className="stat-value">30 min</span>
          </div>
          <div className="stat">
            <span className="stat-label">Consistency</span>
            <span className="stat-value">14% 🔥</span>
          </div>
        </div>
        <p className="footer-text">
          💡 This plan adapts based on your performance. Continue solving problems to get personalized adjustments!
        </p>
      </div>
    </div>
  );
}

export default StudyPlanCard;
