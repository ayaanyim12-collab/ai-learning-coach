import React, { useState, useEffect } from 'react';
import { studentAPI, problemAPI, analyticsAPI } from '../services/api';
import AccuracyCard from '../components/AccuracyCard';
import WeakConceptsCard from '../components/WeakConceptsCard';
import RecommendedProblemsCard from '../components/RecommendedProblemsCard';
import StudyPlanCard from '../components/StudyPlanCard';
import ExamPreparationCard from '../components/ExamPreparationCard';
import './Dashboard.css';

function Dashboard({ user }) {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const response = await studentAPI.getDashboard();
        setDashboardData(response.data);
      } catch (err) {
        setError('Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) return (
    <div className="dashboard-container loading">
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    </div>
  );
  if (error) return (
    <div className="dashboard-container">
      <div className="error-container">
        <h2>⚠️ Error</h2>
        <p>{error}</p>
      </div>
    </div>
  );

  return (
    <div className="dashboard-container">
      {/* Welcome Section */}
      <div className="dashboard-welcome">
        <div className="welcome-content">
          <h1>Welcome back, {user?.name}! 👋</h1>
          <p className="welcome-subtitle">Here's your personalized learning dashboard</p>
        </div>
        <div className="quick-stats">
          <div className="quick-stat">
            <span className="stat-icon">📝</span>
            <div className="stat-info">
              <span className="stat-label">Problems Solved</span>
              <span className="stat-value">{dashboardData?.totalProblemsSolved || 0}</span>
            </div>
          </div>
          <div className="quick-stat">
            <span className="stat-icon">🕐</span>
            <div className="stat-info">
              <span className="stat-label">Study Time</span>
              <span className="stat-value">{dashboardData?.studyMinutes || 0} min</span>
            </div>
          </div>
          <div className="quick-stat">
            <span className="stat-icon">🔥</span>
            <div className="stat-info">
              <span className="stat-label">Streak</span>
              <span className="stat-value">{dashboardData?.streak || 0} days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="dashboard-grid-main">
        {/* Row 1: Accuracy */}
        <div className="dashboard-row full-width">
          <AccuracyCard accuracyData={dashboardData?.accuracyData} />
        </div>

        {/* Row 2: Weak Concepts and Recommended Problems */}
        <div className="dashboard-row two-columns">
          <div className="column">
            <WeakConceptsCard weakConceptsData={dashboardData?.weakConcepts} />
          </div>
          <div className="column">
            <RecommendedProblemsCard recommendedData={dashboardData?.recommendedProblems} />
          </div>
        </div>

        {/* Row 3: Study Plan and Exam Prep */}
        <div className="dashboard-row two-columns">
          <div className="column">
            <StudyPlanCard studyPlanData={dashboardData?.studyPlan} />
          </div>
          <div className="column">
            <ExamPreparationCard examData={dashboardData?.examPrep} />
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="dashboard-row full-width recent-activity-row">
        <div className="card recent-activity-card">
          <h2>📊 Recent Activity</h2>
          {dashboardData?.recentActivity?.length > 0 ? (
            <div className="activity-list-container">
              {dashboardData.recentActivity.slice(0, 5).map((activity, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-left">
                    <span className={`activity-status-badge ${activity.isCorrect ? 'correct' : 'incorrect'}`}>
                      {activity.isCorrect ? '✓' : '✗'}
                    </span>
                    <div className="activity-details">
                      <span className="activity-problem">{activity.problem}</span>
                      <span className="activity-time">{activity.timeSpent}s • {activity.concept || 'General'}</span>
                    </div>
                  </div>
                  <span className={`activity-result ${activity.isCorrect ? 'correct' : 'incorrect'}`}>
                    {activity.isCorrect ? 'Correct ✓' : 'Incorrect ✗'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-activity">
              <p>🎯 Start solving problems to see your activity here</p>
            </div>
          )}
        </div>
      </div>

      {/* AI Insights Section */}
      <div className="dashboard-row full-width ai-insights-row">
        <div className="card ai-insights-card">
          <h2>🤖 AI Insights & Recommendations</h2>
          {dashboardData?.aiInsights ? (
            <div className="insights-content">
              <p className="insights-text">{dashboardData.aiInsights}</p>
              <div className="insights-actions">
                <a href="/recommendations" className="action-link primary">
                  <span>💡</span> View AI Recommendations
                </a>
                <a href="/study-plan" className="action-link secondary">
                  <span>📅</span> Generate Study Plan
                </a>
                <a href="/problem-history" className="action-link secondary">
                  <span>📈</span> View Progress Analysis
                </a>
              </div>
            </div>
          ) : (
            <div className="insights-empty">
              <p>📚 Keep solving problems to unlock AI-powered personalized insights!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
