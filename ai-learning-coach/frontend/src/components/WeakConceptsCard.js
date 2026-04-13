import React, { useState } from 'react';

function WeakConceptsCard({ weakConceptsData }) {
  const [expandedConcept, setExpandedConcept] = useState(null);

  const [defaultData] = useState([
    {
      concept: 'Calculus',
      accuracy: 45,
      severity: 'high',
      mistakeCount: 12,
      primaryMistake: 'concept_misunderstanding',
      suggestedTopics: ['Derivatives', 'Integration', 'Limits']
    },
    {
      concept: 'Algebra',
      accuracy: 65,
      severity: 'medium',
      mistakeCount: 8,
      primaryMistake: 'calculation_mistake',
      suggestedTopics: ['Factorization', 'Quadratic Equations']
    },
    {
      concept: 'Physics',
      accuracy: 55,
      severity: 'high',
      mistakeCount: 10,
      primaryMistake: 'question_misinterpretation',
      suggestedTopics: ['Newton\'s Laws', 'Energy', 'Momentum']
    }
  ]);

  const data = weakConceptsData || defaultData;

  const getSeverityIcon = (severity) => {
    switch(severity) {
      case 'critical': return '🔴';
      case 'high': return '🟠';
      case 'medium': return '🟡';
      case 'low': return '🟢';
      default: return '⚪';
    }
  };

  const getSeverityColor = (severity) => {
    switch(severity) {
      case 'critical': return '#d32f2f';
      case 'high': return '#f57c00';
      case 'medium': return '#fbc02d';
      case 'low': return '#388e3c';
      default: return '#9e9e9e';
    }
  };

  const getMistakeTypeIcon = (mistakeType) => {
    switch(mistakeType) {
      case 'concept_misunderstanding': return '🧠';
      case 'calculation_mistake': return '🔢';
      case 'question_misinterpretation': return '📖';
      default: return '❓';
    }
  };

  return (
    <div className="weak-concepts-card card">
      <div className="card-header">
        <h2>⚠️ Weak Concepts</h2>
        <span className="badge-count">{data.length} areas</span>
      </div>

      <div className="weak-concepts-list">
        {data.length > 0 ? (
          data.map((concept, index) => (
            <div key={index} className={`concept-item severity-${concept.severity}`}>
              <div 
                className="concept-header"
                onClick={() => setExpandedConcept(expandedConcept === index ? null : index)}
              >
                <div className="concept-left">
                  <span className="severity-icon">{getSeverityIcon(concept.severity)}</span>
                  <div className="concept-info">
                    <h3>{concept.concept}</h3>
                    <span className="severity-label">{concept.severity.charAt(0).toUpperCase() + concept.severity.slice(1)} Priority</span>
                  </div>
                </div>

                <div className="concept-right">
                  <div className="accuracy-gauge">
                    <div className="accuracy-ring">
                      <svg width="50" height="50" className="svg-gauge">
                        <circle
                          cx="25"
                          cy="25"
                          r="20"
                          fill="none"
                          stroke="rgba(200, 200, 200, 0.3)"
                          strokeWidth="4"
                        />
                        <circle
                          cx="25"
                          cy="25"
                          r="20"
                          fill="none"
                          stroke={getSeverityColor(concept.severity)}
                          strokeWidth="4"
                          strokeDasharray={`${(concept.accuracy / 100) * 125.6} 125.6`}
                          strokeLinecap="round"
                          transform="rotate(-90 25 25)"
                        />
                      </svg>
                      <span className="accuracy-text">{concept.accuracy}%</span>
                    </div>
                  </div>
                  <span className="toggle-icon">{expandedConcept === index ? '▼' : '▶'}</span>
                </div>
              </div>

              {expandedConcept === index && (
                <div className="concept-details">
                  <div className="detail-section">
                    <h4>📊 Analysis</h4>
                    <div className="detail-row">
                      <span className="detail-label">Primary Issue:</span>
                      <span className="detail-value">
                        {getMistakeTypeIcon(concept.primaryMistake)} 
                        {concept.primaryMistake.replace(/_/g, ' ').toUpperCase()}
                      </span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">Mistakes:</span>
                      <span className="detail-value">{concept.mistakeCount} errors</span>
                    </div>
                  </div>

                  <div className="detail-section">
                    <h4>📚 Suggested Topics to Review</h4>
                    <div className="topics-list">
                      {concept.suggestedTopics.map((topic, idx) => (
                        <button key={idx} className="topic-button">
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="detail-section">
                    <button className="practice-button">
                      📝 Practice {concept.concept} Problems
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>🎉 No weak concepts detected! Great job!</p>
          </div>
        )}
      </div>

      {data.length > 0 && (
        <div className="weak-concepts-footer">
          <p className="footer-hint">💡 Click on any concept to see suggested practice topics</p>
        </div>
      )}
    </div>
  );
}

export default WeakConceptsCard;
