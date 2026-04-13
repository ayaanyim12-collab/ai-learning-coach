import React, { useState } from 'react';

function ExamPreparationCard({ examData }) {
  const [expandedTopic, setExpandedTopic] = useState(null);

  const [defaultData] = useState({
    examDate: '2026-05-15',
    daysUntilExam: 33,
    readinessScore: 68,
    readinessLevel: 'On Track',
    totalTopics: 12,
    topicsReady: 8,
    topicsNeedWork: 4,
    estimatedScore: 72,
    prepareTopics: [
      {
        topic: 'Calculus Fundamentals',
        readiness: 45,
        status: 'needs-work',
        materials: 'Video Lectures, Practice Sets',
        estimatedHours: 8,
        priority: 'high',
        resources: [
          { name: 'Khan Academy - Derivatives', type: 'video' },
          { name: 'Problem Set #5-8', type: 'practice' },
          { name: 'Exam Mock Test 1', type: 'test' }
        ]
      },
      {
        topic: 'Linear Algebra',
        readiness: 75,
        status: 'on-track',
        materials: 'Practice Problems, Quizzes',
        estimatedHours: 4,
        priority: 'medium',
        resources: [
          { name: 'Matrix Operations Practice', type: 'practice' },
          { name: 'Weekly Quiz', type: 'test' }
        ]
      },
      {
        topic: 'Physics Applications',
        readiness: 52,
        status: 'needs-work',
        materials: 'Concept Review, Problem Solving',
        estimatedHours: 10,
        priority: 'high',
        resources: [
          { name: 'Newton\'s Laws Review', type: 'video' },
          { name: 'Problem Solving Workshop', type: 'practice' },
          { name: 'Practice Exam 2', type: 'test' }
        ]
      },
      {
        topic: 'Geometry & Trigonometry',
        readiness: 88,
        status: 'ready',
        materials: 'Ready for Exam',
        estimatedHours: 2,
        priority: 'low',
        resources: [
          { name: 'Final Review Quiz', type: 'test' }
        ]
      }
    ]
  });

  const data = examData || defaultData;

  const getReadinessColor = (readiness) => {
    if (readiness >= 80) return '#4CAF50';
    if (readiness >= 60) return '#2196F3';
    if (readiness >= 40) return '#FF9800';
    return '#F44336';
  };

  const getReadinessLabel = (readiness) => {
    if (readiness >= 80) return 'Ready 🟢';
    if (readiness >= 60) return 'On Track 🔵';
    if (readiness >= 40) return 'Needs Work 🟡';
    return 'Critical 🔴';
  };

  const getPriorityIcon = (priority) => {
    switch(priority) {
      case 'high': return '🔴';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const getResourceIcon = (type) => {
    switch(type) {
      case 'video': return '🎥';
      case 'practice': return '✏️';
      case 'test': return '📊';
      default: return '📄';
    }
  };

  return (
    <div className="exam-prep-card card">
      <div className="card-header">
        <h2>🎓 Exam Preparation Summary</h2>
        <span className="exam-date">May 15, 2026</span>
      </div>

      <div className="exam-prep-content">
        <div className="readiness-overview">
          <div className="readiness-gauge-container">
            <div className="readiness-gauge">
              <svg width="120" height="120" className="gauge-svg">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="rgba(200, 200, 200, 0.3)"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke={getReadinessColor(data.readinessScore)}
                  strokeWidth="8"
                  strokeDasharray={`${(data.readinessScore / 100) * 314} 314`}
                  strokeLinecap="round"
                  transform="rotate(-90 60 60)"
                />
              </svg>
              <div className="gauge-text">
                <span className="score">{data.readinessScore}%</span>
                <span className="label">{getReadinessLabel(data.readinessScore)}</span>
              </div>
            </div>
          </div>

          <div className="readiness-stats">
            <div className="stat-box ready">
              <span className="stat-number">{data.topicsReady}</span>
              <span className="stat-label">Topics Ready</span>
            </div>
            <div className="stat-box needs-work">
              <span className="stat-number">{data.topicsNeedWork}</span>
              <span className="stat-label">Need Attention</span>
            </div>
            <div className="stat-box estimate">
              <span className="stat-number">{data.estimatedScore}</span>
              <span className="stat-label">Est. Score</span>
            </div>
            <div className="stat-box timing">
              <span className="stat-number">{data.daysUntilExam}</span>
              <span className="stat-label">Days Left</span>
            </div>
          </div>
        </div>

        <div className="exam-timeline">
          <h3>📋 Exam Preparation Timeline</h3>
          <div className="timeline-items">
            <div className="timeline-item completed">
              <span className="timeline-marker">✓</span>
              <span className="timeline-label">Week 1: Fundamentals Review</span>
              <span className="timeline-date">Completed</span>
            </div>
            <div className="timeline-item active">
              <span className="timeline-marker">⏳</span>
              <span className="timeline-label">Week 2-3: Weak Areas Focus</span>
              <span className="timeline-date">In Progress</span>
            </div>
            <div className="timeline-item pending">
              <span className="timeline-marker">→</span>
              <span className="timeline-label">Week 4: Mixed Practice & Tests</span>
              <span className="timeline-date">Starting Apr 19</span>
            </div>
            <div className="timeline-item pending">
              <span className="timeline-marker">→</span>
              <span className="timeline-label">Week 5: Final Review</span>
              <span className="timeline-date">Starting Apr 26</span>
            </div>
          </div>
        </div>

        <div className="topics-readiness">
          <h3>📚 Topic Readiness Breakdown</h3>
          
          <div className="topics-list">
            {data.prepareTopics.map((topic, index) => (
              <div key={index} className={`topic-item readiness-${topic.status}`}>
                <div 
                  className="topic-header"
                  onClick={() => setExpandedTopic(expandedTopic === index ? null : index)}
                >
                  <div className="topic-left">
                    <span className="topic-priority">{getPriorityIcon(topic.priority)}</span>
                    <div className="topic-info">
                      <h4>{topic.topic}</h4>
                      <span className="readiness-status">{getReadinessLabel(topic.readiness)}</span>
                    </div>
                  </div>

                  <div className="topic-right">
                    <div className="readiness-bar">
                      <div 
                        className="readiness-fill"
                        style={{ 
                          width: `${topic.readiness}%`,
                          backgroundColor: getReadinessColor(topic.readiness)
                        }}
                      />
                    </div>
                    <span className="readiness-percent">{topic.readiness}%</span>
                    <span className="toggle-icon">{expandedTopic === index ? '▼' : '▶'}</span>
                  </div>
                </div>

                {expandedTopic === index && (
                  <div className="topic-expanded">
                    <div className="expanded-content">
                      <div className="info-grid">
                        <div className="info-item">
                          <span className="info-label">Priority:</span>
                          <span className="info-value">{topic.priority.charAt(0).toUpperCase() + topic.priority.slice(1)}</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Est. Time:</span>
                          <span className="info-value">⏱️ {topic.estimatedHours} hours</span>
                        </div>
                        <div className="info-item">
                          <span className="info-label">Status:</span>
                          <span className="info-value">{topic.status.replace('-', ' ').toUpperCase()}</span>
                        </div>
                      </div>

                      <div className="resources-section">
                        <h5>📖 Recommended Resources:</h5>
                        <ul className="resources-list">
                          {topic.resources.map((resource, idx) => (
                            <li key={idx} className="resource-item">
                              <span className="resource-icon">{getResourceIcon(resource.type)}</span>
                              <span className="resource-name">{resource.name}</span>
                              <button className="resource-btn">→ Access</button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="exam-prep-footer">
        <div className="recommendation-box">
          <h4>🎯 AI Recommendation</h4>
          <p>
            Focus on <strong>Calculus Fundamentals</strong> and <strong>Physics Applications</strong> 
            this week. These are your highest-impact areas. Allocate 2-3 hours daily to these topics 
            and you could improve your estimated score by 8-12 points.
          </p>
        </div>
        <button className="btn-primary full-width">
          📈 Generate Personalized Action Plan
        </button>
      </div>
    </div>
  );
}

export default ExamPreparationCard;
