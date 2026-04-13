# Backend Setup Guide

## Prerequisites

- Node.js v14+ installed
- npm or yarn package manager
- MongoDB (local or cloud instance)

## Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
cp .env.example .env
```

4. **Configure .env file:**
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-learning-coach
JWT_SECRET=your-super-secret-key-change-in-production
NODE_ENV=development
```

## MongoDB Setup

### Local MongoDB

**Windows:**
1. Download MongoDB from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run installer and follow setup wizard
3. Start MongoDB service

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

### MongoDB Atlas (Cloud)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free cluster
3. Get connection string
4. Update `MONGODB_URI` in .env

## Available Scripts

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

### Testing
```bash
npm test
```

## Project Structure

```
backend/
├── routes/
│   ├── auth.js           # Authentication endpoints
│   ├── student.js        # Student profile endpoints
│   ├── problems.js       # Problem tracking endpoints
│   └── analytics.js      # Analytics and AI endpoints
├── models/
│   ├── Student.js        # Student schema
│   └── ProblemHistory.js # Problem history schema
├── middleware/
│   ├── auth.js          # JWT authentication
│   └── errorHandler.js  # Error handling
├── ai/
│   └── analyzer.js      # AI analysis module
├── server.js            # Express server
├── package.json
├── .env.example
└── README.md
```

## API Endpoints

### Authentication Routes (`/api/auth`)

**Register**
```
POST /api/auth/register
Body: {
  name: string,
  email: string,
  password: string
}
Response: {
  user: { id, name, email },
  token: string
}
```

**Login**
```
POST /api/auth/login
Body: {
  email: string,
  password: string
}
Response: {
  user: { id, name, email },
  token: string
}
```

**Logout**
```
POST /api/auth/logout
Headers: { Authorization: Bearer <token> }
```

### Student Routes (`/api/student`)

**Get Profile**
```
GET /api/student/profile
Headers: { Authorization: Bearer <token> }
```

**Update Profile**
```
PUT /api/student/profile
Headers: { Authorization: Bearer <token> }
Body: { name?, preferences? }
```

**Get Dashboard**
```
GET /api/student/dashboard
Headers: { Authorization: Bearer <token> }
```

### Problem Routes (`/api/problems`)

**Submit Answer**
```
POST /api/problems/submit
Headers: { Authorization: Bearer <token> }
Body: {
  problemId: string,
  answer: string,
  isCorrect: boolean,
  timeSpent: number
}
```

**Get History**
```
GET /api/problems/history?limit=50
Headers: { Authorization: Bearer <token> }
```

**Get Problem Detail**
```
GET /api/problems/:problemId
Headers: { Authorization: Bearer <token> }
```

### Analytics Routes (`/api/analytics`)

**Analyze Wrong Answers**
```
GET /api/analytics/wrong-answers
Headers: { Authorization: Bearer <token> }
```

**Get Weak Areas**
```
GET /api/analytics/weak-areas
Headers: { Authorization: Bearer <token> }
```

**Get Recommendations**
```
GET /api/analytics/recommendations
Headers: { Authorization: Bearer <token> }
```

**Generate Study Plan**
```
POST /api/analytics/generate-study-plan
Headers: { Authorization: Bearer <token> }
Body: {
  subject: string,
  targetDate: string (YYYY-MM-DD)
}
```

**Generate Exam Summary**
```
POST /api/analytics/generate-exam-summary
Headers: { Authorization: Bearer <token> }
Body: {
  examType: string (midterm|final|entrance|competitive)
}
```

## Database Initialization

```bash
# From backend directory
node ../database/seed.js
```

This creates:
- Sample student account
- Sample problem history records

## Middleware

### Authentication Middleware
- Validates JWT token
- Adds user info to request
- Protects routes that require authentication

### Error Handler
- Centralized error handling
- Consistent error responses
- Logging support

## Authentication Flow

1. **Register/Login**
   - User sends credentials
   - Server validates and returns JWT token
   - Client stores token in localStorage

2. **Authenticated Requests**
   - Client includes token in Authorization header
   - Middleware verifies token
   - Request proceeds if valid

3. **Token Expiration**
   - Tokens expire after 7 days
   - User must login again for new token

## Development Tips

### Testing API Endpoints

**Using cURL:**
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Using Postman:**
1. Import provided Postman collection
2. Set up environment variables
3. Execute requests

**Using VS Code Rest Client:**
1. Install REST Client extension
2. Create `.http` file
3. Use simple syntax to test endpoints

### Debug Mode

Add to server.js:
```javascript
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});
```

### Database Inspection

**MongoDB Compass:**
1. Download MongoDB Compass
2. Connect to your MongoDB instance
3. View collections and documents

**CLI:**
```bash
mongosh
use ai-learning-coach
db.students.find()
db.problemHistories.find()
```

## Common Issues

**Port 5000 already in use?**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

**MongoDB connection failed?**
1. Check MongoDB is running
2. Verify connection string
3. Check network connectivity

**JWT errors?**
1. Verify JWT_SECRET is set
2. Check token format
3. Clear cache if needed

## Deployment

### Prepare for Production

1. Change `JWT_SECRET` to secure value
2. Set `NODE_ENV` to "production"
3. Use production MongoDB URI
4. Set appropriate `PORT`

### Deploy to Heroku

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main
```

### Deploy to Traditional Server

1. SSH into server
2. Clone repository
3. Install dependencies
4. Configure .env
5. Use PM2 for process management:
```bash
npm install -g pm2
pm2 start server.js --name "ai-learning-coach"
pm2 save
pm2 startup
```

## Performance Optimization

1. **Database Indexing**: Already configured for common queries
2. **Request Validation**: Implement in production
3. **Rate Limiting**: Consider adding for production
4. **Caching**: Implement Redis for frequently accessed data

## Security Best Practices

1. ✅ Use HTTPS in production
2. ✅ Secure JWT_SECRET (use strong value)
3. ✅ Validate/sanitize all inputs
4. ✅ Implement CORS properly
5. ✅ Use helmet for security headers
6. ✅ Hash passwords (bcryptjs)
7. ✅ Rate limiting on auth endpoints
8. ✅ OWASP compliance

## Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [JWT.io](https://jwt.io/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

---

**Happy Coding! 🚀**
