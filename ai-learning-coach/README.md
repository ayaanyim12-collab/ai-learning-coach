# AI Personal Learning Coach 🤖

A full-stack learning management system powered by AI that provides personalized learning paths, problem-solving analytics, and adaptive study recommendations.

## 🎯 Features

### Student Features
- **Student Authentication**: Secure login and registration system
- **Dashboard**: Real-time learning statistics and progress tracking
- **Problem Solving History**: Track all solved problems with detailed analytics
- **AI Analysis**: Deep analysis of wrong answers and learning patterns
- **Personalized Recommendations**: AI-generated study recommendations based on weak areas
- **Smart Study Plan Generator**: Adaptive study plans tailored to target dates
- **Exam Preparation**: Customized exam summaries and strategies

### AI Capabilities
- **Pattern Recognition**: Identifies learning patterns and behavioral trends
- **Knowledge Gap Detection**: Pinpoints specific areas needing improvement
- **Adaptive Difficulty**: Progressive difficulty scaling based on performance
- **Temporal Analysis**: Identifies optimal learning times
- **Predictive Analytics**: Predicts future weak areas
- **Learning Path Generation**: Creates personalized learning journeys

## 📁 Project Structure

```
ai-learning-coach/
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/           # Page components
│   │   ├── components/      # Reusable components
│   │   ├── services/        # API services
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── backend/                  # Node.js/Express server
│   ├── routes/              # API routes
│   ├── models/              # MongoDB schemas
│   ├── middleware/          # Express middleware
│   ├── ai/                  # AI analysis modules
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── database/                # MongoDB configuration
│   ├── README.md
│   ├── seed.js
│   └── schema.md
├── ai/                      # AI modules
│   ├── analyzer.js
│   ├── advancedAnalyzer.js
│   ├── patternRecognizer.js
│   ├── learningCoach.js
│   └── README.md
└── README.md
```

## 🚀 Technologies Used

### Frontend
- **React 18**: UI library
- **React Router**: Navigation
- **Axios**: HTTP client
- **Chart.js**: Data visualization
- **CSS3**: Styling

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database
- **Mongoose**: ODM for MongoDB
- **JWT**: Authentication
- **Bcryptjs**: Password hashing

### AI & Analytics
- Pattern Recognition
- Temporal Analysis
- Adaptive Learning Algorithms
- Predictive Analytics

## 📋 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to backend folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure `.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-learning-coach
JWT_SECRET=your-secret-key-here
NODE_ENV=development
```

5. (Optional) Initialize database with sample data:
```bash
node ../database/seed.js
```

6. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

### Frontend Setup

1. Navigate to frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will open at `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new student
- `POST /api/auth/login` - Login student
- `POST /api/auth/logout` - Logout student

### Student Profile
- `GET /api/student/profile` - Get student profile
- `PUT /api/student/profile` - Update student profile
- `GET /api/student/dashboard` - Get dashboard data

### Problems
- `POST /api/problems/submit` - Submit problem answer
- `GET /api/problems/history` - Get problem history
- `GET /api/problems/:problemId` - Get specific problem

### Analytics
- `GET /api/analytics/wrong-answers` - Analyze wrong answers
- `GET /api/analytics/weak-areas` - Get identified weak areas
- `GET /api/analytics/recommendations` - Get recommendations
- `POST /api/analytics/generate-study-plan` - Generate study plan
- `POST /api/analytics/generate-exam-summary` - Generate exam summary

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your_token_here>
```

## 📊 Data Models

### Student Model
```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  joinedAt: Date,
  weakAreas: [String],
  preferences: {
    studyStyle: String,
    difficulty: String,
    dailyGoal: Number
  }
}
```

### ProblemHistory Model
```javascript
{
  studentId: ObjectId,
  problemId: String,
  category: String,
  difficulty: String,
  answer: String,
  correctAnswer: String,
  isCorrect: Boolean,
  timeSpent: Number, // seconds
  solvedAt: Date
}
```

## 🤖 AI Modules

### 1. Core Analyzer
- Wrong answer analysis
- Batch analytics
- Recommendations generation
- Study plan creation
- Exam summaries

### 2. Advanced Analyzer
- Knowledge gap identification
- Learning path generation
- Future weakness prediction
- Smart recommendations

### 3. Pattern Recognizer
- Temporal pattern analysis
- Streak detection
- Difficulty mastery analysis
- Optimal study duration

### 4. Learning Coach
- Adaptive recommendations
- Difficulty progression
- Optimal learning time identification
- Motivational content generation

## 🧪 Testing

### Backend Testing
```bash
npm test
```

### Frontend Testing
```bash
npm test
```

## 📈 Key Features Breakdown

### 1. Problem Solving History
- Track all attempted problems
- Store correct/incorrect status
- Record time spent on each problem
- Categorize by subject/topic

### 2. AI Analysis
- Identify wrong answer patterns
- Detect knowledge gaps
- Recognize temporal trends
- Predict future challenges

### 3. Personalized Recommendations
- Priority-based suggestions
- Difficulty-adjusted problems
- Time-estimate recommendations
- Resource type selection

### 4. Study Plan Generation
- Time-bound study plans
- Weekly breakdown
- Topic distribution
- Adaptive scheduling

### 5. Exam Preparation
- Key concept identification
- Problem area highlighting
- Readiness assessment
- Strategy tips

## 🔍 Performance Monitoring

The system tracks:
- Total problems solved
- Accuracy rates
- Time spent studying
- Category-wise performance
- Temporal patterns
- Learning velocity

## 🛠️ Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check MONGODB_URI in .env
- Verify network connectivity

### Frontend API Connection Issues
- Check REACT_APP_API_URL in frontend .env
- Verify backend is running on specified port
- Check CORS settings in backend

### Authentication Issues
- Ensure JWT_SECRET is set
- Check token expiration
- Verify token format in requests

## 📄 License

MIT License

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues and questions, please open an issue in the repository.

## 🎓 Learning Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [React Documentation](https://react.dev/)
- [JWT Introduction](https://jwt.io/introduction)

## 🚀 Future Enhancements

- [ ] Mobile app (React Native)
- [ ] Real-time collaborative learning
- [ ] Video integration for tutorials
- [ ] Advanced ML models for predictions
- [ ] Gamification features
- [ ] Social learning features
- [ ] Integration with LMS platforms
- [ ] Multi-language support

---

**Happy Learning! 📚✨**
