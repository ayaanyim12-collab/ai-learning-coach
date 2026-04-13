import React, { useState, useEffect } from 'react';
import { analyticsAPI } from '../services/api';
import './Recommendations.css';

function Recommendations() {
  const [recommendations, setRecommendations] = useState([]);
  const [weakAreas, setWeakAreas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [recRes, weakRes] = await Promise.all([
          analyticsAPI.getPersonalizedRecommendations(),
          analyticsAPI.getWeakAreas(),
        ]);
        setRecommendations(recRes.data.recommendations);
        setWeakAreas(weakRes.data.weakAreas);
      } catch (err) {
        setError('Failed to load recommendations');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h1>Personalized Recommendations</h1>

      {error && <div className="error-msg">{error}</div>}

      <div className="recommendations-grid">
        <section className="recommendations-section card">
          <h2>📚 AI-Generated Recommendations</h2>
          {recommendations.length > 0 ? (
            <ul className="recommendation-list">
              {recommendations.map((rec, index) => (
                <li key={index} className="recommendation-item">
                  <div className="rec-header">
                    <span className="rec-topic">{rec.topic}</span>
                    <span className={`rec-priority priority-${rec.priority}`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="rec-description">{rec.description}</p>
                  <div className="rec-meta">
                    <span className="rec-difficulty">Difficulty: {rec.difficulty}</span>
                    <span className="rec-est-time">Estimated Time: {rec.estimatedTime}m</span>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p>No recommendations available yet. Solve more problems to get personalized recommendations!</p>
          )}
        </section>

        <section className="weak-areas-section card">
          <h2>⚠️ Areas to Improve</h2>
          {weakAreas.length > 0 ? (
            <div className="weak-areas-list">
              {weakAreas.map((area, index) => (
                <div key={index} className="weak-area-item">
                  <div className="area-header">
                    <h3>{area.subject}</h3>
                    <span className={`accuracy-badge accuracy-${Math.round(area.accuracy / 25)}`}>
                      {area.accuracy}% Accuracy
                    </span>
                  </div>
                  <p className="area-description">{area.description}</p>
                  <div className="area-stats">
                    <span>Problems: {area.problemCount}</span>
                    <span>Correct: {area.correctCount}</span>
                  </div>
                  <button className="study-btn">Practice {area.subject}</button>
                </div>
              ))}
            </div>
          ) : (
            <p>No weak areas identified yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}

export default Recommendations;
