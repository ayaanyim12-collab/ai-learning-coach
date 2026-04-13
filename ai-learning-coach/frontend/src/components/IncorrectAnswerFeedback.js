import React, { useState, useEffect } from 'react';
import ExplanationDisplay from './ExplanationDisplay';
import './IncorrectAnswerFeedback.css';

function IncorrectAnswerFeedback({ 
  problem, 
  studentAnswer, 
  correctAnswer, 
  onContinue,
  explanationData 
}) {
  const [showExplanation, setShowExplanation] = useState(false);
  const [explanation, setExplanation] = useState(explanationData || null);
  const [loading, setLoading] = useState(!explanationData);

  useEffect(() => {
    if (!explanationData && !explanation && loading) {
      // Simulate fetching explanation
      const timer = setTimeout(() => {
        // In a real app, this would be an API call
        setExplanation({
          concept: problem.concept || 'Mathematics',
          wrongAnswerAnalysis: {
            studentAnswer,
            correctAnswer,
            mistakeType: 'Calculation Error',
            whatWentWrong: 'You made an arithmetic mistake in one of the steps',
            impact: 'This affects the final answer',
            frequencyOfThisMistake: 'Very common - 45% of students make this',
            examples: ['Sign error', 'Order of operations mistake']
          },
          conceptExplanation: {
            explanation: 'The correct approach is to...',
            fundamentalPrinciple: 'Key principle explained',
            keySteps: ['Step 1', 'Step 2', 'Step 3'],
            commonConfusion: 'Common mistake explanation',
            whyCorrect: 'Why this answer is correct'
          },
          practiceProblem: {
            title: 'Similar Practice Problem',
            description: 'A similar problem to practice',
            difficulty: 'medium',
            hint: 'Here\'s a hint...',
            estimatedTime: 10,
            keySkill: 'Problem-solving'
          },
          resources: [
            { type: 'video', title: 'Video Tutorial', duration: '10 min' },
            { type: 'practice', title: 'Practice Problems', pages: '5 pages' }
          ],
          keyTakeaways: [
            'Key takeaway 1',
            'Key takeaway 2',
            'Key takeaway 3'
          ],
          encouragement: {
            positiveMessage: 'You\'re doing great!',
            motivationalTip: 'Practice makes perfect',
            nextStep: 'Try similar problems'
          }
        });
        setLoading(false);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <div className="incorrect-feedback-wrapper">
      <div className="incorrect-feedback-card">
        <div className="feedback-header">
          <h2>❌ Oops! That's not correct.</h2>
          <p className="feedback-subtitle">Let's learn from this mistake</p>
        </div>

        <div className="feedback-content">
          <div className="answer-display">
            <div className="your-answer">
              <span className="label">Your Answer</span>
              <span className="value incorrect">{studentAnswer}</span>
            </div>
            <div className="divider">vs</div>
            <div className="correct-answer">
              <span className="label">Correct Answer</span>
              <span className="value correct">{correctAnswer}</span>
            </div>
          </div>

          <div className="problem-info">
            {problem.concept && (
              <div className="info-item">
                <span className="info-label">📚 Concept:</span>
                <span className="info-value">{problem.concept}</span>
              </div>
            )}
            {problem.difficulty && (
              <div className="info-item">
                <span className="info-label">⭐ Difficulty:</span>
                <span className="info-value">{problem.difficulty}</span>
              </div>
            )}
          </div>

          <div className="feedback-message">
            <p>
              Don't worry! Mistakes help you learn. Let's understand what went wrong 
              and how to approach this type of problem correctly next time.
            </p>
          </div>
        </div>

        <div className="feedback-actions">
          <button 
            className="btn-explanation"
            onClick={() => setShowExplanation(true)}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner"></span> Generating Explanation...
              </>
            ) : (
              <>💡 View AI Explanation</>
            )}
          </button>
          
          <button 
            className="btn-continue"
            onClick={onContinue}
          >
            Skip for Now →
          </button>
        </div>

        <div className="quick-tips">
          <h4>💡 Quick Tips:</h4>
          <ul>
            <li>Take time to review the explanation</li>
            <li>Practice the similar problem suggested</li>
            <li>Ask yourself: "Why is the answer correct?"</li>
          </ul>
        </div>
      </div>

      {showExplanation && explanation && (
        <ExplanationDisplay 
          explanation={explanation}
          onClose={() => setShowExplanation(false)}
        />
      )}
    </div>
  );
}

export default IncorrectAnswerFeedback;
