/**
 * Learning Analysis API Routes
 * Endpoints for analyzing student learning data
 */

const express = require('express');
const LearningDataAnalyzer = require('../modules/LearningDataAnalyzer');
const router = express.Router();

/**
 * POST /api/analysis/analyze
 * Analyze a batch of student problem-solving data
 * 
 * Request body: {
 *   problems: [
 *     {
 *       problem_id: string,
 *       correct_or_wrong: boolean,
 *       solving_time: number (seconds),
 *       concept_tag: string
 *     }
 *   ]
 * }
 * 
 * Response: Comprehensive analysis JSON
 */
router.post('/analyze', (req, res) => {
  try {
    const { problems } = req.body;

    if (!problems || !Array.isArray(problems)) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Request body must contain "problems" array',
      });
    }

    if (problems.length === 0) {
      return res.status(400).json({
        error: 'Empty data',
        message: 'At least one problem record is required',
      });
    }

    // Analyze the learning data
    const analysis = LearningDataAnalyzer.analyzeStudentPerformance(problems);

    res.json({
      success: true,
      data: analysis,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Analysis failed',
      message: error.message,
    });
  }
});

/**
 * POST /api/analysis/single-problem
 * Analyze a single problem attempt
 * 
 * Request body: {
 *   problem_id: string,
 *   correct_or_wrong: boolean,
 *   solving_time: number,
 *   concept_tag: string
 * }
 */
router.post('/single-problem', (req, res) => {
  try {
    const problemData = req.body;

    const analysis = LearningDataAnalyzer.analyzeProblem(problemData);

    res.json({
      success: true,
      data: analysis,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(400).json({
      error: 'Invalid problem data',
      message: error.message,
    });
  }
});

/**
 * POST /api/analysis/weak-concepts
 * Detect weak concepts from learning data
 * 
 * Request body: {
 *   problems: [...]
 * }
 */
router.post('/weak-concepts', (req, res) => {
  try {
    const { problems } = req.body;

    if (!problems || !Array.isArray(problems)) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Request body must contain "problems" array',
      });
    }

    // Analyze individual problems first
    const analyzedProblems = problems.map(p => LearningDataAnalyzer.analyzeProblem(p));

    // Detect weak concepts
    const weakConcepts = LearningDataAnalyzer.detectWeakConcepts(analyzedProblems);

    res.json({
      success: true,
      data: {
        total_concepts: new Set(problems.map(p => p.concept_tag)).size,
        weak_concepts_count: weakConcepts.length,
        weak_concepts: weakConcepts,
      },
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Weak concept detection failed',
      message: error.message,
    });
  }
});

/**
 * POST /api/analysis/mistake-patterns
 * Analyze mistake patterns in student work
 * 
 * Request body: {
 *   problems: [...]
 * }
 */
router.post('/mistake-patterns', (req, res) => {
  try {
    const { problems } = req.body;

    if (!problems || !Array.isArray(problems)) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Request body must contain "problems" array',
      });
    }

    // Analyze individual problems first
    const analyzedProblems = problems.map(p => LearningDataAnalyzer.analyzeProblem(p));

    // Analyze mistake patterns
    const mistakePatterns = LearningDataAnalyzer.analyzeMistakePatterns(analyzedProblems);

    res.json({
      success: true,
      data: mistakePatterns,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Mistake pattern analysis failed',
      message: error.message,
    });
  }
});

/**
 * POST /api/analysis/accuracy
 * Calculate accuracy metrics
 * 
 * Request body: {
 *   problems: [...]
 * }
 */
router.post('/accuracy', (req, res) => {
  try {
    const { problems } = req.body;

    if (!problems || !Array.isArray(problems)) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Request body must contain "problems" array',
      });
    }

    // Analyze individual problems first
    const analyzedProblems = problems.map(p => LearningDataAnalyzer.analyzeProblem(p));

    // Calculate accuracy
    const accuracy = LearningDataAnalyzer.calculateAccuracy(analyzedProblems);

    res.json({
      success: true,
      data: accuracy,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      error: 'Accuracy calculation failed',
      message: error.message,
    });
  }
});

module.exports = router;
