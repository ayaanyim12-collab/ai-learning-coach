import React, { useState } from 'react';

function RecommendedProblemsCard({ recommendedData }) {
  const [selectedProblem, setSelectedProblem] = useState(null);

  const [defaultData] = useState([
    {
      problemId: 'P001',
      title: 'Derivative of Polynomial Functions',
      concept: 'Calculus',
      difficulty: 'medium',
      relevanceScore: 95,
      reason: 'Detected weakness in calculus fundamentals',
      estimatedTime: 15,
      successRate: '42%',
      attempts: 5
    },
    {
      problemId: 'P002',
      title: 'Solving Quadratic Equations',
      concept: 'Algebra',
      difficulty: 'medium',
      relevanceScore: 88,
      reason: 'Calculation mistakes in previous attempts',
      estimatedTime: 12,
      successRate: '65%',
      attempts: 3
    },
    {
      problemId: 'P003',
      title: 'Newton\'s Second Law Applications',
      concept: 'Physics',
      difficulty: 'hard',
      relevanceScore: 92,
      reason: 'Question interpretation issues detected',
      estimatedTime: 20,
      successRate: '55%',
      attempts: 4
    },
    {
      problemId: 'P004',
      title: 'Integration by Substitution',
      concept: 'Calculus',
      difficulty: 'hard',
      relevanceScore: 85,
      reason: 'High success probability based on learning pattern',
      estimatedTime: 18,
      successRate: '38%',
      attempts: 6
    }
  ]);

  const data = recommendedData || defaultData;

  const getDifficultyColor = (difficulty) => {
    switch(difficulty) {
      case 'easy': return '#4CAF50';
      case 'medium': return '#FF9800';
      case 'hard': return '#F44336';
      default: return '#999';
    }
  };

  const getDifficultyLabel = (difficulty) => {
    switch(difficulty) {
      case 'easy': return '⭐';
      case 'medium': return '⭐⭐';
      case 'hard': return '⭐⭐⭐';
      default: return '?';
    }
  };

  const getRelevanceBadge = (score) => {
    if (score >= 90) return '🔥 Hot';
    if (score >= 80) return '⚡ High';
    if (score >= 70) return '👍 Good';
    return '✓ Recommended';
  };

  return (
    <div className="recommended-problems-card card">
      <div className="card-header">
        <h2>🎯 Recommended Problems</h2>
        <span className="badge-count">{data.length} problems</span>
      </div>

      <div className="problems-container">
        <div className="problems-list">
          {data.map((problem, index) => (
            <div
              key={index}
              className={`problem-item ${selectedProblem === index ? 'selected' : ''}`}
              onClick={() => setSelectedProblem(selectedProblem === index ? null : index)}
            >
              <div className="problem-left">
                <div className="problem-number">#{index + 1}</div>
              </div>

              <div className="problem-middle">
                <h3 className="problem-title">{problem.title}</h3>
                <div className="problem-meta">
                  <span className="concept-tag">{problem.concept}</span>
                  <span className="difficulty" style={{ color: getDifficultyColor(problem.difficulty) }}>
                    {getDifficultyLabel(problem.difficulty)}
                  </span>
                </div>
              </div>

              <div className="problem-right">
                <div className="relevance-score">
                  <span className="relevance-badge">{getRelevanceBadge(problem.relevanceScore)}</span>
                  <span className="score-number">{problem.relevanceScore}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProblem !== null && (
          <div className="problem-details-panel">
            <div className="details-header">
              <h3>{data[selectedProblem].title}</h3>
              <button 
                className="close-button"
                onClick={() => setSelectedProblem(null)}
              >
                ✕
              </button>
            </div>

            <div className="details-content">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Difficulty</span>
                  <span className="detail-value">
                    {data[selectedProblem].difficulty.charAt(0).toUpperCase() + data[selectedProblem].difficulty.slice(1)} 
                    {' '}{getDifficultyLabel(data[selectedProblem].difficulty)}
                  </span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Est. Time</span>
                  <span className="detail-value">⏱️ {data[selectedProblem].estimatedTime} min</span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Success Rate</span>
                  <span className="detail-value">📊 {data[selectedProblem].successRate}</span>
                </div>

                <div className="detail-item">
                  <span className="detail-label">Your Attempts</span>
                  <span className="detail-value">🔄 {data[selectedProblem].attempts} tries</span>
                </div>
              </div>

              <div className="detail-section">
                <h4>Why This Problem?</h4>
                <p className="reason-text">
                  💡 {data[selectedProblem].reason}
                </p>
              </div>

              <div className="reasoning-section">
                <h4>Personalized Insights</h4>
                <ul className="insights-list">
                  <li>This concept is in your weak areas</li>
                  <li>Similar problems have improved scores by 15% on average</li>
                  <li>Estimated to take {data[selectedProblem].estimatedTime} minutes</li>
                </ul>
              </div>

              <div className="action-buttons">
                <button className="btn-primary">
                  ▶️ Start Problem
                </button>
                <button className="btn-secondary">
                  📖 View Hint
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="problems-footer">
        <p className="footer-text">
          ✨ Problems are personalized based on your learning patterns and weak areas
        </p>
      </div>
    </div>
  );
}

export default RecommendedProblemsCard;
