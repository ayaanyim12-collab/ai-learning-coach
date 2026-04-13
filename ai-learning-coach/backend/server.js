require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoose = require('mongoose');
const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/student');
const problemRoutes = require('./routes/problems');
const analyticsRoutes = require('./routes/analytics');
const learningAnalysisRoutes = require('./routes/learningAnalysis');
const explanationRoutes = require('./routes/explanations');
const { errorHandler } = require('./middleware/errorHandler');
const { authMiddleware } = require('./middleware/auth');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Database Connection
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-learning-coach';
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/student', authMiddleware, studentRoutes);
app.use('/api/problems', authMiddleware, problemRoutes);
app.use('/api/analytics', authMiddleware, analyticsRoutes);
app.use('/api/analysis', learningAnalysisRoutes);
app.use('/api/explanations', authMiddleware, explanationRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Error handling
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
