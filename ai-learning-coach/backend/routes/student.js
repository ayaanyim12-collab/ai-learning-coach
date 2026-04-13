const express = require('express');
const Student = require('../models/Student');
const ProblemHistory = require('../models/ProblemHistory');
const router = express.Router();

// Get student profile
router.get('/profile', async (req, res) => {
  try {
    const student = await Student.findById(req.user.id).select('-password');
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch profile', error });
  }
});

// Update student profile
router.put('/profile', async (req, res) => {
  try {
    const { name, preferences } = req.body;
    const student = await Student.findByIdAndUpdate(
      req.user.id,
      { name, preferences },
      { new: true }
    ).select('-password');
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: 'Failed to update profile', error });
  }
});

// Get dashboard data
router.get('/dashboard', async (req, res) => {
  try {
    const student = await Student.findById(req.user.id);
    const problemHistory = await ProblemHistory.find({ studentId: req.user.id });

    const totalProblemsSolved = problemHistory.length;
    const correctAnswers = problemHistory.filter(p => p.isCorrect).length;
    const accuracyRate = totalProblemsSolved > 0 ? Math.round((correctAnswers / totalProblemsSolved) * 100) : 0;
    
    const weakAreas = student.weakAreas || [];
    const studyMinutes = problemHistory.reduce((sum, p) => sum + (p.timeSpent || 0), 0) / 60;

    const recentActivity = problemHistory.slice(-5).reverse().map(p => ({
      problem: `Problem ${p.problemId}`,
      isCorrect: p.isCorrect,
      timeSpent: p.timeSpent,
    }));

    res.json({
      totalProblemsSolved,
      accuracyRate,
      weakAreasCount: weakAreas.length,
      studyMinutes: Math.round(studyMinutes),
      recentActivity,
      aiInsights: `You are performing well! Focus on ${weakAreas.length > 0 ? weakAreas[0] : 'all topics'} for improvement.`,
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch dashboard', error });
  }
});

module.exports = router;
