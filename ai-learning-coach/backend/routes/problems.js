const express = require('express');
const ProblemHistory = require('../models/ProblemHistory');
const Student = require('../models/Student');
const { analyzeWrongAnswer } = require('../ai/analyzer');
const router = express.Router();

// Submit problem answer
router.post('/submit', async (req, res) => {
  try {
    const { problemId, answer, isCorrect, timeSpent } = req.body;

    const history = new ProblemHistory({
      studentId: req.user.id,
      problemId,
      answer,
      isCorrect,
      timeSpent,
      solvedAt: new Date(),
    });

    await history.save();

    // Update student's weak areas if answer is incorrect
    if (!isCorrect) {
      const analysis = analyzeWrongAnswer(problemId, answer);
      const student = await Student.findById(req.user.id);
      if (!student.weakAreas.includes(analysis.category)) {
        student.weakAreas.push(analysis.category);
        await student.save();
      }
    }

    res.status(201).json({
      message: 'Answer submitted successfully',
      history,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to submit answer', error });
  }
});

// Get problem history
router.get('/history', async (req, res) => {
  try {
    const limit = req.query.limit || 50;
    const history = await ProblemHistory.find({ studentId: req.user.id })
      .limit(Number(limit))
      .sort({ solvedAt: -1 });

    res.json({ history });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch history', error });
  }
});

// Get specific problem detail
router.get('/:problemId', async (req, res) => {
  try {
    const { problemId } = req.params;
    const history = await ProblemHistory.findOne({
      studentId: req.user.id,
      problemId,
    });

    if (!history) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch problem', error });
  }
});

module.exports = router;
