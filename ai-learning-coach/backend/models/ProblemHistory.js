const mongoose = require('mongoose');

const problemHistorySchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: true,
  },
  problemId: {
    type: String,
    required: true,
  },
  category: String,
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
  },
  answer: String,
  correctAnswer: String,
  isCorrect: {
    type: Boolean,
    required: true,
  },
  timeSpent: Number, // in seconds
  solvedAt: {
    type: Date,
    default: Date.now,
  },
  userAnswer: String,
});

module.exports = mongoose.model('ProblemHistory', problemHistorySchema);
