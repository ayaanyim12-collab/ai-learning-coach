# Getting Started with AI Personal Learning Coach

## Quick Start Guide

### 1. Backend Setup (5 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Create .env file and configure
cp .env.example .env
# Edit .env with your settings

# Start the server
npm start
```

Server runs at: `http://localhost:5000`

### 2. Frontend Setup (5 minutes)

```bash
# Navigate to frontend (in a new terminal)
cd frontend

# Install dependencies
npm install

# Create .env file
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Start the development server
npm start
```

Frontend runs at: `http://localhost:3000`

### 3. Database Setup (Optional)

To initialize with sample data:

```bash
cd database
node seed.js
```

## Default Test Account (after initialization)

- Email: `student@example.com`
- Password: `initial-password` (change this in production)

## Project Architecture

```
┌─────────────────┐
│   React Web     │
│   (Port 3000)   │
└────────┬────────┘
         │
    REST API
         │
┌────────▼────────┐
│  Express.js     │
│  (Port 5000)    │
└────────┬────────┘
         │
┌────────▼────────────┐
│   MongoDB Database  │
│   Collections:      │
│   - students        │
│   - problemHistories│
└─────────────────────┘
```

## Main Features Overview

| Feature | Route | Status |
|---------|-------|--------|
| Student Login | `/login` | ✅ Implemented |
| Dashboard | `/dashboard` | ✅ Implemented |
| Problem History | `/history` | ✅ Implemented |
| Recommendations | `/recommendations` | ✅ Implemented |
| Study Plan | `/study-plan` | ✅ Implemented |
| Exam Prep | `/exam-prep` | ✅ Implemented |

## API Quick Reference

### Auth Endpoints
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
```

### Student Endpoints
```
GET    /api/student/profile
PUT    /api/student/profile
GET    /api/student/dashboard
```

### Problem Endpoints
```
POST   /api/problems/submit
GET    /api/problems/history
GET    /api/problems/:problemId
```

### Analytics Endpoints
```
GET    /api/analytics/wrong-answers
GET    /api/analytics/weak-areas
GET    /api/analytics/recommendations
POST   /api/analytics/generate-study-plan
POST   /api/analytics/generate-exam-summary
```

## Environment Setup

### Windows
```cmd
# Backend
cd backend
npm install
copy .env.example .env
npm start

# Frontend (new terminal)
cd frontend
npm install
npm start
```

### Mac/Linux
```bash
# Backend
cd backend
npm install
cp .env.example .env
npm start

# Frontend (new terminal)
cd frontend
npm install
npm start
```

## Troubleshooting

### Port already in use?
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### MongoDB connection failed?
- Ensure MongoDB is running
- Check connection string in .env
- Verify authentication if using cloud DB

### Frontend can't reach API?
- Check REACT_APP_API_URL in .env
- Ensure backend server is running
- Check browser console for CORS errors

## Development Tips

1. **Frontend Development**
   - Use React DevTools browser extension
   - Check Network tab for API calls
   - Inspect Console for errors

2. **Backend Development**
   - Use Postman for API testing
   - Check logs in terminal
   - Use nodemon for auto-restarts

3. **Database Development**
   - Use MongoDB Compass for visualization
   - Review seed.js for sample data structure
   - Check Collections in MongoDB

## Next Steps

1. ✅ Set up backend and frontend
2. ✅ Test the login flow
3. ✅ Add problem solving data
4. ✅ Check analytics and recommendations
5. ✅ Customize AI analysis logic
6. ✅ Deploy both services

## Resources

- [Backend Setup Guide](./backend/README.md)
- [Frontend Setup Guide](./frontend/README.md)
- [Database Schema](./database/schema.md)
- [AI Modules](./ai/README.md)

---

**Happy Coding! 🚀**
