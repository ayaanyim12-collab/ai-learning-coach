// AI Module Documentation and Index
// This folder contains all AI analysis and learning coach modules

/**
 * MODULES:
 * 
 * 1. analyzer.js - Core AI analysis
 *    - analyzeWrongAnswer(): Analyze a single incorrect answer
 *    - analyzeWrongAnswers(): Batch analysis of wrong answers
 *    - generateRecommendations(): Create personalized recommendations
 *    - generateStudyPlan(): Generate time-based study plans
 *    - generateExamSummary(): Create exam preparation summaries
 * 
 * 2. advancedAnalyzer.js - Advanced pattern recognition
 *    - identifyKnowledgeGaps(): Detect specific learning gaps
 *    - generateLearningPath(): Create personalized learning paths
 *    - predictFutureWeaknesses(): Predict upcoming challenges
 *    - generateSmartRecommendations(): AI-powered recommendations
 * 
 * 3. patternRecognizer.js - Behavioral and temporal analysis
 *    - analyzeTemporalPatterns(): When does student perform best?
 *    - detectStreak(): Identify success/failure streaks
 *    - analyzeDifficultyMastery(): Analyze performance by difficulty
 *    - analyzeOptimalStudyDuration(): Find ideal study session length
 * 
 * 4. learningCoach.js - Adaptive learning strategies
 *    - generateStudyRecommendations(): Personalized study plans
 *    - createAdaptiveDifficultyPath(): Progressive difficulty scaling
 *    - identifyOptimalLearningTime(): Find student's peak times
 *    - generateMotionalContent(): Motivational messages
 * 
 * USAGE EXAMPLES:
 * 
 * const AIAnalyzer = require('./advancedAnalyzer');
 * const gaps = AIAnalyzer.identifyKnowledgeGaps(wrongAnswers);
 * 
 * const PatternRecognizer = require('./patternRecognizer');
 * const patterns = PatternRecognizer.analyzeTemporalPatterns(history);
 * 
 * const LearningCoach = require('./learningCoach');
 * const recommendations = LearningCoach.generateStudyRecommendations(profile);
 */

module.exports = {
  analyzer: require('./analyzer'),
  advancedAnalyzer: require('./advancedAnalyzer'),
  patternRecognizer: require('./patternRecognizer'),
  learningCoach: require('./learningCoach'),
};
