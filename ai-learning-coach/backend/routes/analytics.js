const express = require('express');
const ProblemHistory = require('../models/ProblemHistory');
const Student = require('../models/Student');
const {
  analyzeWrongAnswers,
  generateRecommendations,
  generateStudyPlan,
  generateExamSummary,
} = require('../ai/analyzer');
const router = express.Router();

// Get wrong answers analysis
router.get('/wrong-answers', async (req, res) => {
  try {
    const wrongAnswers = await ProblemHistory.find({
      studentId: req.user.id,
      isCorrect: false,
    });

    const analysis = analyzeWrongAnswers(wrongAnswers);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: 'Failed to analyze wrong answers', error });
  }
});

// Get weak areas
router.get('/weak-areas', async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const allHistory = await ProblemHistory.find({ studentId: req.user.id });

    const weakAreas = student.weakAreas.map(area => {
      const areaProblems = allHistory.filter(h => h.category === area);
      const correct = areaProblems.filter(h => h.isCorrect).length;
      const accuracy = areaProblems.length > 0
        ? Math.round((correct / areaProblems.length) * 100)
        : 0;

      return {
        subject: area,
        description: `You need to focus on ${area}. Current accuracy rate is ${accuracy}%.`,
        problemCount: areaProblems.length,
        correctCount: correct,
        accuracy,
      };
    });

    res.json({ weakAreas });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch weak areas', error });
  }
});

// Get personalized recommendations
router.get('/recommendations', async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const recommendations = generateRecommendations(student.weakAreas);
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate recommendations', error });
  }
});

// Generate study plan
router.post('/generate-study-plan', async (req, res) => {
  try {
    const { subject, targetDate } = req.body;
    const studyPlan = generateStudyPlan(subject, targetDate);
    res.json(studyPlan);
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate study plan', error });
  }
});

// Generate exam summary
router.post('/generate-exam-summary', async (req, res) => {
  try {
    const { examType } = req.body;
    const student = await Student.findById(req.user.id);
    const summary = generateExamSummary(examType, student.weakAreas);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate exam summary', error });
  }
});

module.exports = router;
