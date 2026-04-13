import React, { useState, useEffect } from 'react';
import { Doughnut, Line } from 'react-chartjs-2';
import 'chart.js/auto';

function AccuracyCard({ accuracyData }) {
  const [defaultData] = useState({
    overallAccuracy: 72,
    correctCount: 36,
    incorrectCount: 14,
    accuracyByTopic: {
      algebra: 85,
      calculus: 65,
      physics: 70,
      geometry: 90
    },
    monthlyTrend: [65, 68, 70, 72, 75, 73, 72]
  });

  const data = accuracyData || defaultData;

  // Doughnut chart data for overall accuracy
  const doughnutChartData = {
    labels: ['Correct', 'Incorrect'],
    datasets: [
      {
        label: 'Problems Solved',
        data: [data.correctCount, data.incorrectCount],
        backgroundColor: ['#4CAF50', '#FF6B6B'],
        borderColor: ['#45a049', '#ff5252'],
        borderWidth: 2,
        circumference: 180,
        rotation: 270,
      }
    ]
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom',
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.label + ': ' + context.parsed + ' problems';
          }
        }
      }
    },
    cutout: '70%'
  };

  // Bar chart for accuracy by topic
  const topicChartData = {
    labels: Object.keys(data.accuracyByTopic),
    datasets: [
      {
        label: 'Accuracy %',
        data: Object.values(data.accuracyByTopic),
        backgroundColor: [
          'rgba(76, 175, 80, 0.7)',
          'rgba(255, 193, 7, 0.7)',
          'rgba(33, 150, 243, 0.7)',
          'rgba(156, 39, 176, 0.7)'
        ],
        borderColor: [
          '#4CAF50',
          '#FFC107',
          '#2196F3',
          '#9C27B0'
        ],
        borderWidth: 2,
        borderRadius: 5,
      }
    ]
  };

  const topicChartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    indexAxis: 'y',
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            return context.parsed.x + '%';
          }
        }
      }
    },
    scales: {
      x: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(200, 200, 200, 0.1)'
        }
      },
      y: {
        grid: {
          display: false
        }
      }
    }
  };

  return (
    <div className="accuracy-card card">
      <div className="card-header">
        <h2>📊 Student Accuracy Rate</h2>
        <div className="accuracy-badge">{data.overallAccuracy}%</div>
      </div>

      <div className="accuracy-content">
        <div className="chart-container accuracy-chart">
          <h3>Overall Performance</h3>
          <Doughnut data={doughnutChartData} options={doughnutOptions} />
          <div className="accuracy-stats">
            <div className="stat-item correct">
              <span className="stat-label">Correct</span>
              <span className="stat-value">{data.correctCount}</span>
            </div>
            <div className="stat-item incorrect">
              <span className="stat-label">Incorrect</span>
              <span className="stat-value">{data.incorrectCount}</span>
            </div>
          </div>
        </div>

        <div className="chart-container topic-chart">
          <h3>Accuracy by Topic</h3>
          <div className="horizontal-bar-chart">
            {Object.entries(data.accuracyByTopic).map(([topic, accuracy]) => (
              <div key={topic} className="topic-row">
                <div className="topic-label">{topic.charAt(0).toUpperCase() + topic.slice(1)}</div>
                <div className="progress-bar">
                  <div 
                    className={`progress-fill accuracy-${accuracy >= 80 ? 'high' : accuracy >= 60 ? 'medium' : 'low'}`}
                    style={{ width: `${accuracy}%` }}
                  >
                    <span className="progress-text">{accuracy}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="accuracy-footer">
        <p className="trend-text">
          {data.overallAccuracy >= 80 ? '🎉 Great performance!' : 
           data.overallAccuracy >= 60 ? '📈 Keep practicing!' : 
           '💪 Room for improvement'}
        </p>
      </div>
    </div>
  );
}

export default AccuracyCard;
