import React, { useState, useEffect } from 'react';
import { problemAPI } from '../services/api';
import './ProblemHistory.css';

function ProblemHistory() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await problemAPI.getHistory();
        setHistory(response.data.history);
      } catch (err) {
        setError('Failed to load history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  const getFilteredHistory = () => {
    if (filter === 'correct') {
      return history.filter(item => item.isCorrect);
    } else if (filter === 'incorrect') {
      return history.filter(item => !item.isCorrect);
    }
    return history;
  };

  const filteredHistory = getFilteredHistory();
  const correctCount = history.filter(h => h.isCorrect).length;
  const totalCount = history.length;

  if (loading) return <div className="container"><p>Loading...</p></div>;

  return (
    <div className="container">
      <h1>Problem Solving History</h1>

      <div className="history-stats">
        <div className="stat">
          <span className="stat-label">Total Solved</span>
          <span className="stat-value">{totalCount}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Correct</span>
          <span className="stat-value correct">{correctCount}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Incorrect</span>
          <span className="stat-value incorrect">{totalCount - correctCount}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Success Rate</span>
          <span className="stat-value">{totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0}%</span>
        </div>
      </div>

      <div className="filter-section">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Problems
        </button>
        <button
          className={`filter-btn ${filter === 'correct' ? 'active' : ''}`}
          onClick={() => setFilter('correct')}
        >
          Correct Only
        </button>
        <button
          className={`filter-btn ${filter === 'incorrect' ? 'active' : ''}`}
          onClick={() => setFilter('incorrect')}
        >
          Incorrect Only
        </button>
      </div>

      {error && <div className="error-msg">{error}</div>}

      <div className="history-list">
        {filteredHistory.length > 0 ? (
          filteredHistory.map((item, index) => (
            <div key={index} className="history-item card">
              <div className="item-header">
                <span className="item-number">Problem #{item.problemId}</span>
                <span className={`item-status ${item.isCorrect ? 'correct' : 'incorrect'}`}>
                  {item.isCorrect ? '✓ Correct' : '✗ Incorrect'}
                </span>
              </div>
              <div className="item-details">
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Difficulty:</strong> {item.difficulty}</p>
                <p><strong>Time Spent:</strong> {item.timeSpent} seconds</p>
                {!item.isCorrect && (
                  <div className="incorrect-details">
                    <p><strong>Your Answer:</strong> {item.userAnswer}</p>
                    <p><strong>Correct Answer:</strong> {item.correctAnswer}</p>
                  </div>
                )}
              </div>
              <div className="item-date">{new Date(item.solvedAt).toLocaleString()}</div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <p>No problems found. Start solving to build your history!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProblemHistory;
