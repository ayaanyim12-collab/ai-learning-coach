const express = require('express');
const AIExplainer = require('../ai/AIExplainer');
const ProblemHistory = require('../models/ProblemHistory');
const router = express.Router();

/**
 * GET /api/explanations/:problemId
 * Get detailed explanation for an incorrectly answered problem
 */
router.get('/:problemId', async (req, res) => {
  try {
    const { problemId } = req.params;
    
    // Fetch problem history for this student
    const history = await ProblemHistory.findOne({
      studentId: req.user.id,
      problemId
    });

    if (!history) {
      return res.status(404).json({ 
        message: 'Problem history not found',
        success: false 
      });
    }

    if (history.isCorrect) {
      return res.status(400).json({ 
        message: 'Problem was answered correctly - no explanation needed',
        success: false 
      });
    }

    // Generate explanation using AI
    const explanation = AIExplainer.generateExplanation({
      problemId,
      problemTitle: history.problemTitle || `Problem ${problemId}`,
      concept: history.concept || 'General Mathematics',
      difficulty: history.difficulty || 'medium',
      studentAnswer: history.answer,
      correctAnswer: history.correctAnswer,
      problemType: history.problemType || 'standard'
    });

    res.json({
      success: true,
      data: explanation,
      message: 'Explanation generated successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      message: 'Failed to generate explanation',
      error: error.message 
    });
  }
});

/**
 * POST /api/explanations/generate
 * Generate explanation for a problem on-the-fly (without storing)
 */
router.post('/generate', async (req, res) => {
  try {
    const {
      problemId,
      problemTitle,
      concept,
      difficulty,
      studentAnswer,
      correctAnswer,
      problemType
    } = req.body;

    // Validate required fields
    if (!studentAnswer || !correctAnswer || !concept) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields: studentAnswer, correctAnswer, concept'
      });
    }

    const explanation = AIExplainer.generateExplanation({
      problemId: problemId || 'temp',
      problemTitle: problemTitle || 'Problem',
      concept,
      difficulty: difficulty || 'medium',
      studentAnswer,
      correctAnswer,
      problemType: problemType || 'standard'
    });

    res.json({
      success: true,
      data: explanation,
      message: 'Explanation generated successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to generate explanation',
      error: error.message
    });
  }
});

/**
 * GET /api/explanations/quick/:problemId
 * Get quick/summary explanation (less detailed, faster)
 */
router.get('/quick/:problemId', async (req, res) => {
  try {
    const { problemId } = req.params;
    
    const history = await ProblemHistory.findOne({
      studentId: req.user.id,
      problemId
    });

    if (!history) {
      return res.status(404).json({ 
        success: false,
        message: 'Problem history not found'
      });
    }

    if (history.isCorrect) {
      return res.status(400).json({ 
        success: false,
        message: 'Problem was answered correctly'
      });
    }

    const quickExplanation = AIExplainer.getQuickExplanation({
      problemId,
      problemTitle: history.problemTitle || `Problem ${problemId}`,
      concept: history.concept || 'General',
      difficulty: history.difficulty || 'medium',
      studentAnswer: history.answer,
      correctAnswer: history.correctAnswer,
      problemType: history.problemType || 'standard'
    });

    res.json({
      success: true,
      data: quickExplanation,
      message: 'Quick explanation generated'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to get quick explanation',
      error: error.message
    });
  }
});

/**
 * POST /api/explanations/batch
 * Generate explanations for multiple problems
 */
router.post('/batch', async (req, res) => {
  try {
    const { problems } = req.body;

    if (!Array.isArray(problems) || problems.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an array of problems'
      });
    }

    const explanations = AIExplainer.generateBatchExplanations(problems);

    res.json({
      success: true,
      data: explanations,
      count: explanations.length,
      message: `Generated ${explanations.length} explanations`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to generate batch explanations',
      error: error.message
    });
  }
});

/**
 * GET /api/explanations/student/:studentId/mistakes
 * Get explanations for all wrong answers by a student
 */
router.get('/student/:studentId/mistakes', async (req, res) => {
  try {
    const { studentId } = req.params;
    const limit = req.query.limit || 10;

    // Get all wrong answers for this student
    const wrongAnswers = await ProblemHistory.find({
      studentId,
      isCorrect: false
    })
    .sort({ solvedAt: -1 })
    .limit(Number(limit));

    if (wrongAnswers.length === 0) {
      return res.json({
        success: true,
        data: [],
        message: 'No incorrect answers found'
      });
    }

    // Generate explanations for each
    const explanations = wrongAnswers.map(answer => 
      AIExplainer.getQuickExplanation({
        problemId: answer.problemId,
        problemTitle: answer.problemTitle || `Problem ${answer.problemId}`,
        concept: answer.concept || 'General',
        difficulty: answer.difficulty || 'medium',
        studentAnswer: answer.answer,
        correctAnswer: answer.correctAnswer,
        problemType: answer.problemType || 'standard'
      })
    );

    res.json({
      success: true,
      data: explanations,
      count: explanations.length,
      message: `Generated ${explanations.length} explanations for wrong answers`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch mistake explanations',
      error: error.message
    });
  }
});

/**
 * GET /api/explanations/concept/:concept
 * Get learning resources for a specific concept
 */
router.get('/concept/:concept', async (req, res) => {
  try {
    const { concept } = req.params;
    
    // Get resources for this concept (can be extended with DB)
    const resources = AIExplainer.getRecommendedResources(
      decodeURIComponent(concept),
      'standard'
    );

    res.json({
      success: true,
      data: {
        concept: decodeURIComponent(concept),
        resources,
        totalResources: resources.length
      },
      message: 'Resources retrieved successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Failed to fetch concept resources',
      error: error.message
    });
  }
});

module.exports = router;
