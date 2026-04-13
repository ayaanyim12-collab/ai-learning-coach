import React, { useState } from 'react';
import { analyticsAPI } from '../services/api';
import './StudyPlan.css';

function StudyPlan() {
  const [subject, setSubject] = useState('');
  const [targetDate, setTargetDate] = useState('');
  const [studyPlan, setStudyPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGeneratePlan = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await analyticsAPI.generateStudyPlan(subject, targetDate);
      setStudyPlan(response.data);
    } catch (err) {
      setError('Failed to generate study plan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>🎯 AI Study Plan Generator</h1>

      <div className="plan-generator card">
        <h2>Generate Your Personalized Study Plan</h2>
        <form onSubmit={handleGeneratePlan}>
          <div className="form-group">
            <label htmlFor="subject">Subject/Topic</label>
            <input
              id="subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g., Mathematics, Physics, Literature"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="targetDate">Target Date</label>
            <input
              id="targetDate"
              type="date"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="generate-btn" disabled={loading}>
            {loading ? 'Generating Plan...' : 'Generate Study Plan'}
          </button>
        </form>
      </div>

      {error && <div className="error-msg">{error}</div>}

      {studyPlan && (
        <div className="study-plan-result">
          <h2>📅 Your Study Plan: {subject}</h2>
          <div className="plan-summary card">
            <p><strong>Duration:</strong> {studyPlan.duration}</p>
            <p><strong>Total Study Hours:</strong> {studyPlan.totalHours}</p>
            <p><strong>Target Date:</strong> {studyPlan.targetDate}</p>
            <p><strong>Difficulty Level:</strong> {studyPlan.difficultyLevel}</p>
          </div>

          <div className="plan-schedule">
            <h3>📋 Weekly Schedule</h3>
            {studyPlan.weeklySchedule?.map((week, index) => (
              <div key={index} className="week card">
                <h4>{week.title}</h4>
                <ul className="topic-list">
                  {week.topics?.map((topic, topicIndex) => (
                    <li key={topicIndex}>
                      <span className="topic-name">{topic.name}</span>
                      <span className="topic-hours">{topic.hours}h</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="plan-tips card">
            <h3>💡 AI Recommendations</h3>
            <ul>
              {studyPlan.recommendations?.map((rec, index) => (
                <li key={index}>{rec}</li>
              ))}
            </ul>
          </div>

          <button className="save-plan-btn">Save Study Plan</button>
        </div>
      )}

      {!studyPlan && !loading && (
        <div className="empty-state card">
          <p>Generate a personalized study plan to stay on track with your learning goals!</p>
        </div>
      )}
    </div>
  );
}

export default StudyPlan;
