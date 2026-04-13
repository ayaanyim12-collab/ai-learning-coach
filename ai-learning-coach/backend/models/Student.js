const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  joinedAt: {
    type: Date,
    default: Date.now,
  },
  weakAreas: {
    type: [String],
    default: [],
  },
  preferences: {
    studyStyle: String,
    difficulty: String,
    dailyGoal: Number,
  },
});

module.exports = mongoose.model('Student', studentSchema);
