import React, { useState, useEffect } from 'react';
import './ExplanationDisplay.css';

function ExplanationDisplay({ explanation, onClose }) {
  const [expandedSection, setExpandedSection] = useState('wrongAnswer');
  const [selectedTab, setSelectedTab] = useState('full');

  if (!explanation) {
    return (
      <div className="explanation-container">
        <p>Loading explanation...</p>
      </div>
    );
  }

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="explanation-wrapper">
      <div className="explanation-overlay" onClick={onClose}></div>
      
      <div className="explanation-modal">
        {/* Header */}
        <div className="explanation-header">
          <h2>📚 AI Explanation</h2>
          <span className="concept-badge">{explanation.concept}</span>
          <button className="close-button" onClick={onClose}>✕</button>
        </div>

        {/* Tab Navigation */}
        <div className="explanation-tabs">
          <button
            className={`tab ${selectedTab === 'full' ? 'active' : ''}`}
            onClick={() => setSelectedTab('full')}
          >
            Full Explanation
          </button>
          <button
            className={`tab ${selectedTab === 'resources' ? 'active' : ''}`}
            onClick={() => setSelectedTab('resources')}
          >
            Learning Resources
          </button>
          <button
            className={`tab ${selectedTab === 'practice' ? 'active' : ''}`}
            onClick={() => setSelectedTab('practice')}
          >
            Similar Problem
          </button>
        </div>

        {/* Content Area */}
        <div className="explanation-content">
          {selectedTab === 'full' && (
            <div className="tab-content">
              {/* Why Wrong Section */}
              <div className="explanation-section">
                <div
                  className="section-header"
                  onClick={() => toggleSection('wrongAnswer')}
                >
                  <h3>❌ Why Your Answer is Wrong</h3>
                  <span className="expand-icon">
                    {expandedSection === 'wrongAnswer' ? '▼' : '▶'}
                  </span>
                </div>

                {expandedSection === 'wrongAnswer' && (
                  <div className="section-content">
                    <div className="answer-comparison">
                      <div className="answer-item incorrect">
                        <span className="label">Your Answer</span>
                        <span className="value">{explanation.wrongAnswerAnalysis.studentAnswer}</span>
                      </div>
                      <div className="comparison-arrow">→</div>
                      <div className="answer-item correct">
                        <span className="label">Correct Answer</span>
                        <span className="value">{explanation.wrongAnswerAnalysis.correctAnswer}</span>
                      </div>
                    </div>

                    <div className="mistake-analysis">
                      <h4>🔍 Mistake Type: {explanation.wrongAnswerAnalysis.mistakeType}</h4>
                      <p className="mistake-explanation">
                        {explanation.wrongAnswerAnalysis.whatWentWrong}
                      </p>

                      <div className="impact-box">
                        <span className="impact-label">Impact:</span>
                        <p>{explanation.wrongAnswerAnalysis.impact}</p>
                      </div>

                      <div className="frequency-box">
                        <span className="frequency-label">Frequency:</span>
                        <p>{explanation.wrongAnswerAnalysis.frequencyOfThisMistake}</p>
                      </div>

                      {explanation.wrongAnswerAnalysis.examples && (
                        <div className="examples-section">
                          <h5>Common Examples of This Mistake:</h5>
                          <ul className="examples-list">
                            {explanation.wrongAnswerAnalysis.examples.map((example, idx) => (
                              <li key={idx}>{example}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Concept Explanation Section */}
              <div className="explanation-section">
                <div
                  className="section-header"
                  onClick={() => toggleSection('concept')}
                >
                  <h3>💡 Understanding the Correct Concept</h3>
                  <span className="expand-icon">
                    {expandedSection === 'concept' ? '▼' : '▶'}
                  </span>
                </div>

                {expandedSection === 'concept' && (
                  <div className="section-content">
                    <div className="concept-explanation">
                      <p className="main-explanation">
                        {explanation.conceptExplanation.explanation}
                      </p>

                      <div className="fundamental-principle">
                        <h4>🎯 Fundamental Principle:</h4>
                        <p className="principle-text">
                          {explanation.conceptExplanation.fundamentalPrinciple}
                        </p>
                      </div>

                      <div className="concept-steps">
                        <h4>📋 Key Steps:</h4>
                        <ol className="steps-list">
                          {explanation.conceptExplanation.keySteps.map((step, idx) => (
                            <li key={idx}>{step}</li>
                          ))}
                        </ol>
                      </div>

                      <div className="common-confusion">
                        <h4>⚠️ Common Confusion:</h4>
                        <p>{explanation.conceptExplanation.commonConfusion}</p>
                      </div>

                      <div className="why-correct">
                        <h4>✓ Why the Correct Answer Works:</h4>
                        <p>{explanation.conceptExplanation.whyCorrect}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Key Takeaways */}
              <div className="explanation-section">
                <div
                  className="section-header"
                  onClick={() => toggleSection('takeaways')}
                >
                  <h3>🎓 Key Takeaways</h3>
                  <span className="expand-icon">
                    {expandedSection === 'takeaways' ? '▼' : '▶'}
                  </span>
                </div>

                {expandedSection === 'takeaways' && (
                  <div className="section-content">
                    <ul className="takeaways-list">
                      {explanation.keyTakeaways.map((takeaway, idx) => (
                        <li key={idx}>
                          <span className="number">{idx + 1}</span>
                          <span className="text">{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Encouragement Section */}
              <div className="encouragement-box">
                <div className="encouragement-header">
                  <span className="encouragement-icon">💪</span>
                  <h4>You've Got This!</h4>
                </div>
                <p className="encouragement-message">
                  {explanation.encouragement.positiveMessage}
                </p>
                <div className="encouragement-tips">
                  <p className="tip-label">💡 {explanation.encouragement.motivationalTip}</p>
                  <p className="next-step">→ {explanation.encouragement.nextStep}</p>
                </div>
              </div>
            </div>
          )}

          {selectedTab === 'resources' && (
            <div className="tab-content">
              <h3>📖 Recommended Learning Resources</h3>
              <div className="resources-container">
                {explanation.resources && explanation.resources.map((resource, idx) => (
                  <div key={idx} className="resource-card">
                    <div className="resource-type">
                      <span className="type-badge">
                        {resource.type === 'video' ? '🎥 Video' :
                         resource.type === 'interactive' ? '🎮 Interactive' :
                         '✏️ Practice'}
                      </span>
                    </div>
                    <h4>{resource.title}</h4>
                    <p className="resource-duration">
                      ⏱️ {resource.duration || resource.pages}
                    </p>
                    <button className="resource-button">Access Resource →</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {selectedTab === 'practice' && (
            <div className="tab-content">
              <h3>🎯 Similar Practice Problem</h3>
              <div className="practice-problem">
                <div className="problem-header">
                  <h4>{explanation.practiceProblem.title}</h4>
                  <span className="difficulty-badge">
                    {explanation.practiceProblem.difficulty === 'easy' ? '⭐ Easy' :
                     explanation.practiceProblem.difficulty === 'medium' ? '⭐⭐ Medium' :
                     '⭐⭐⭐ Hard'}
                  </span>
                </div>

                <div className="problem-description">
                  <p>{explanation.practiceProblem.description}</p>
                </div>

                <div className="problem-info">
                  <div className="info-item">
                    <span className="label">Estimated Time:</span>
                    <span className="value">{explanation.practiceProblem.estimatedTime} min</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Key Skill:</span>
                    <span className="value">{explanation.practiceProblem.keySkill}</span>
                  </div>
                </div>

                <div className="problem-hint">
                  <h5>💡 Hint:</h5>
                  <p>{explanation.practiceProblem.hint}</p>
                </div>

                <div className="problem-action">
                  <p className="order-text">{explanation.practiceProblem.order}</p>
                  <button className="try-problem-button">
                    Try This Problem →
                  </button>
                </div>

                <div className="expected-outcome">
                  <p className="outcome-label">📚 Expected Learning Outcome:</p>
                  <p>{explanation.practiceProblem.expectedLearningOutcome}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="explanation-footer">
          <button className="btn-secondary" onClick={onClose}>
            Close
          </button>
          <button className="btn-primary">
            Practice Similar Problems
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExplanationDisplay;
