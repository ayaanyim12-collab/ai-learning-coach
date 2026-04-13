import React, { useState, useEffect } from 'react';
import IncorrectAnswerFeedback from './IncorrectAnswerFeedback';
import './ProblemSolver.css';

/**
 * Example problem-solving page implementation
 * Shows how to integrate:
 * - Problem display
 * - Answer submission
 * - IncorrectAnswerFeedback modal
 * - Success feedback
 */
function ProblemSolver({ problemId, studentId, onCompleted }) {
  // State Management
  const [problem, setProblem] = useState(null);
  const [studentAnswer, setStudentAnswer] = useState('');
  const [submitting, setSubmitting] = useState(false);
  
  // Feedback States
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');
  
  // Statistics
  const [attempts, setAttempts] = useState(0);
  const [maxAttempts] = useState(3);

  // Load problem on mount
  useEffect(() => {
    loadProblem();
  }, [problemId]);

  const loadProblem = async () => {
    try {
      const response = await fetch(`/api/problems/${problemId}`);
      const data = await response.json();
      if (data.success) {
        setProblem(data.data);
        setStudentAnswer('');
        setIsCorrect(null);
        setAttempts(0);
      }
    } catch (error) {
      console.error('Error loading problem:', error);
      setFeedbackMessage('Failed to load problem. Please try again.');
    }
  };

  const handleSubmitAnswer = async (e) => {
    e.preventDefault();
    
    if (!studentAnswer.trim()) {
      setFeedbackMessage('Please enter an answer');
      return;
    }

    setSubmitting(true);
    setAttempts(attempts + 1);

    try {
      // Submit answer to backend
      const response = await fetch('/api/problems/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${getAuthToken()}` // if using JWT
        },
        body: JSON.stringify({
          problemId: problem.id,
          studentId: studentId,
          studentAnswer: studentAnswer,
          concept: problem.concept,
          difficulty: problem.difficulty || 'medium'
        })
      });

      const result = await response.json();
      const isAnswerCorrect = result.isCorrect;

      if (isAnswerCorrect) {
        // Correct Answer
        setIsCorrect(true);
        setFeedbackMessage('🎉 Excellent! Your answer is correct!');
        
        // Show success for 2 seconds, then move to next problem
        setTimeout(() => {
          if (onCompleted) {
            onCompleted({ success: true });
          } else {
            loadProblem();
          }
        }, 2000);
      } else {
        // Incorrect Answer - Fetch AI Explanation
        setIsCorrect(false);
        
        try {
          const explanationResponse = await fetch('/api/explanations/generate', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${getAuthToken()}`
            },
            body: JSON.stringify({
              problemId: problem.id,
              problemTitle: problem.title,
              concept: problem.concept,
              difficulty: problem.difficulty || 'medium',
              studentAnswer: studentAnswer,
              correctAnswer: result.correctAnswer,
              problemType: problem.type || 'algebra'
            })
          });

          const explanationResult = await explanationResponse.json();
          if (explanationResult.success) {
            setExplanation(explanationResult.data);
          }
        } catch (error) {
          console.error('Error fetching explanation:', error);
          // Explanation will be generated as placeholder in IncorrectAnswerFeedback
        }

        setShowFeedback(true);
      }
    } catch (error) {
      console.error('Error submitting answer:', error);
      setFeedbackMessage('Error submitting answer. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleContinueAfterIncorrect = () => {
    setShowFeedback(false);
    setStudentAnswer('');
    setExplanation(null);

    if (attempts >= maxAttempts) {
      // User has exceeded max attempts
      if (onCompleted) {
        onCompleted({
          success: false,
          reason: 'max_attempts_exceeded',
          attempts: attempts
        });
      } else {
        // Show hint or move to next problem
        setFeedbackMessage(`You've used all ${maxAttempts} attempts. Moving to next problem...`);
        setTimeout(() => loadProblem(), 2000);
      }
    }
  };

  if (!problem) {
    return (
      <div className="problem-solver-loading">
        <div className="spinner"></div>
        <p>Loading problem...</p>
      </div>
    );
  }

  return (
    <div className="problem-solver-wrapper">
      {/* Problem Section */}
      <div className="problem-section">
        <div className="problem-header">
          <h1>{problem.title}</h1>
          <div className="problem-meta">
            {problem.concept && (
              <span className="badge concept-badge">📚 {problem.concept}</span>
            )}
            {problem.difficulty && (
              <span className={`badge difficulty-badge difficulty-${problem.difficulty.toLowerCase()}`}>
                ⭐ {problem.difficulty}
              </span>
            )}
            <span className="badge attempt-badge">
              Attempt {attempts} of {maxAttempts}
            </span>
          </div>
        </div>

        <div className="problem-content">
          {problem.description && (
            <div className="problem-description">
              {problem.description}
            </div>
          )}

          {problem.imageUrl && (
            <div className="problem-image">
              <img src={problem.imageUrl} alt="Problem visualization" />
            </div>
          )}

          {problem.options && problem.options.length > 0 ? (
            // Multiple Choice
            <div className="answer-options">
              {problem.options.map((option, idx) => (
                <label key={idx} className="option-label">
                  <input
                    type="radio"
                    name="answer"
                    value={option}
                    checked={studentAnswer === option}
                    onChange={(e) => setStudentAnswer(e.target.value)}
                    disabled={submitting || isCorrect === true}
                  />
                  <span className="option-text">{option}</span>
                </label>
              ))}
            </div>
          ) : (
            // Open-ended / Text Input
            <form onSubmit={handleSubmitAnswer} className="answer-form">
              <div className="answer-input-group">
                <label htmlFor="student-answer">Your Answer:</label>
                <input
                  id="student-answer"
                  type="text"
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  placeholder="Enter your answer here"
                  disabled={submitting || isCorrect === true}
                  className="answer-input"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || !studentAnswer.trim() || isCorrect === true}
                className="btn-submit"
              >
                {submitting ? (
                  <>
                    <span className="spinner-small"></span> Checking...
                  </>
                ) : (
                  'Submit Answer'
                )}
              </button>
            </form>
          )}

          {problem.hint && (
            <details className="problem-hint">
              <summary>📌 Need a hint?</summary>
              <p>{problem.hint}</p>
            </details>
          )}
        </div>

        {feedbackMessage && isCorrect !== null && (
          <div className={`feedback-banner ${isCorrect ? 'success' : 'error'}`}>
            {feedbackMessage}
          </div>
        )}
      </div>

      {/* Solution Progress */}
      <div className="solution-progress">
        <div className="progress-item">
          <span className="progress-label">Attempts Used</span>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${(attempts / maxAttempts) * 100}%` }}
            />
          </div>
          <span className="progress-text">{attempts}/{maxAttempts}</span>
        </div>
      </div>

      {/* Incorrect Answer Feedback Modal */}
      {showFeedback && !isCorrect && (
        <IncorrectAnswerFeedback
          problem={problem}
          studentAnswer={studentAnswer}
          correctAnswer={explanation?.wrongAnswerAnalysis?.correctAnswer || '?'}
          explanationData={explanation}
          onContinue={handleContinueAfterIncorrect}
        />
      )}

      {/* Success State */}
      {isCorrect === true && (
        <div className="success-overlay">
          <div className="success-card">
            <div className="success-emoji">🎉</div>
            <h2>Perfect!</h2>
            <p>Your answer is correct!</p>
            <div className="success-stats">
              <div className="stat">
                <span className="stat-label">Solved in</span>
                <span className="stat-value">{attempts} {attempts === 1 ? 'attempt' : 'attempts'}</span>
              </div>
              <div className="stat">
                <span className="stat-label">Concept</span>
                <span className="stat-value">{problem.concept || 'Unknown'}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Helper function to get auth token
function getAuthToken() {
  // Implementation depends on your auth system
  return localStorage.getItem('authToken') || '';
}

export default ProblemSolver;
