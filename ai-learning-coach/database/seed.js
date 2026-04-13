// Database Migration Script
// Use this to initialize the database with sample data

const mongoose = require('mongoose');
const Student = require('../backend/models/Student');
const ProblemHistory = require('../backend/models/ProblemHistory');

async function initializeDatabase() {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-learning-coach';
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Drop existing collections
    await Student.deleteMany({});
    await ProblemHistory.deleteMany({});

    // Create sample student
    const student = new Student({
      name: 'Sample Student',
      email: 'student@example.com',
      password: 'hashedPassword', // In real scenario, hash the password
      weakAreas: ['Mathematics', 'Physics'],
      preferences: {
        studyStyle: 'visual',
        difficulty: 'medium',
        dailyGoal: 120,
      },
    });

    await student.save();

    // Create sample problem history
    const sampleProblems = [
      {
        studentId: student._id,
        problemId: 'P001',
        category: 'Mathematics',
        difficulty: 'medium',
        answer: '42',
        correctAnswer: '42',
        isCorrect: true,
        timeSpent: 120,
        userAnswer: '42',
      },
      {
        studentId: student._id,
        problemId: 'P002',
        category: 'Physics',
        difficulty: 'hard',
        answer: 'B',
        correctAnswer: 'C',
        isCorrect: false,
        timeSpent: 300,
        userAnswer: 'B',
      },
    ];

    await ProblemHistory.insertMany(sampleProblems);

    console.log('Database initialized with sample data');
    process.exit(0);
  } catch (error) {
    console.error('Database initialization error:', error);
    process.exit(1);
  }
}

initializeDatabase();
