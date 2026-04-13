import React, { useState } from 'react';
import { analyticsAPI } from '../services/api';
import './ExamPrep.css';

function ExamPrep() {
  const [examType, setExamType] = useState('');
  const [examSummary, setExamSummary] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const examOptions = [
    { value: 'midterm', label: '📚 Midterm Exam' },
    { value: 'final', label: '🎓 Final Exam' },
    { value: 'entrance', label: '🚀 Entrance Exam' },
    { value: 'competitive', label: '⚡ Competitive Exam' },
  ];

  const handleGenerateSummary = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await analyticsAPI.generateExamSummary(examType);
      setExamSummary(response.data);
    } catch (err) {
      setError('Failed to generate exam summary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>📊 Exam Preparation Summary</h1>

      <div className="exam-selector card">
        <h2>Select Exam Type</h2>
        <form onSubmit={handleGenerateSummary}>
          <div className="form-group">
            <label htmlFor="examType">Exam Type</label>
            <select
              id="examType"
              value={examType}
              onChange={(e) => setExamType(e.target.value)}
              required
            >
              <option value="">Choose an exam type...</option>
              {examOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button type="submit" className="generate-btn" disabled={loading}>
            {loading ? 'Generating Summary...' : 'Generate Summary'}
          </button>
        </form>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {examSummary && (
        <div className="exam-summary-result">
          <h2>📋 {examSummary.examTitle} Summary</h2>

          <div className="summary-overview card">
            <div className="overview-stat">
              <span className="stat-icon">📝</span>
              <span className="stat-text">Total Topics</span>
              <span className="stat-value">{examSummary.totalTopics}</span>
            </div>
            <div className="overview-stat">
              <span className="stat-icon">✓</span>
              <span className="stat-text">Topics Covered</span>
              <span className="stat-value">{examSummary.topicsCovered}</span>
            </div>
            <div className="overview-stat">
              <span className="stat-icon">⏱️</span>
              <span className="stat-text">Study Time</span>
              <span className="stat-value">{examSummary.suggestedStudyHours}h</span>
            </div>
            <div className="overview-stat">
              <span className="stat-icon">📈</span>
              <span className="stat-text">Readiness</span>
              <span className="stat-value">{examSummary.readinessScore}%</span>
            </div>
          </div>

          <div className="summary-section card">
            <h3>🎯 Key Concepts to Master</h3>
            <ul className="concepts-list">
              {examSummary.keyConcepts?.map((concept, index) => (
                <li key={index}>
                  <span className="concept-name">{concept.name}</span>
                  <span className="concept-importance">{concept.importance}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="summary-section card">
            <h3>⚠️ Problem Areas</h3>
            {examSummary.problemAreas?.length > 0 ? (
              <ul className="problem-areas-list">
                {examSummary.problemAreas.map((area, index) => (
                  <li key={index}>
                    <span className="area-name">{area.name}</span>
                    <span className="area-priority priority-{area.priority}">
                      {area.priority}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No significant problem areas identified!</p>
            )}
          </div>

          <div className="summary-section card">
            <h3>💡 Final Tips & Strategies</h3>
            <ul className="tips-list">
              {examSummary.tips?.map((tip, index) => (
                <li key={index}>{tip}</li>
              ))}
            </ul>
          </div>

          <div className="action-buttons">
            <button className="download-btn">📥 Download Summary</button>
            <button className="print-btn">🖨️ Print Summary</button>
          </div>
        </div>
      )}

      {!examSummary && !loading && (
        <div className="empty-state card">
          <p>Select an exam type to generate a personalized preparation summary!</p>
        </div>
      )}
    </div>
  );
}

export default ExamPrep;
