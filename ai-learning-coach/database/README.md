// MongoDB Database Configuration
// This file contains the MongoDB connection setup and schemas

/*
CONNECTION SETUP:
1. Make sure MongoDB is running locally or in the cloud
2. Update MONGODB_URI in .env file with your connection string
3. Connection string format: mongodb://[username:password@]host:port/database

EXAMPLE CONNECTION STRINGS:
- Local: mongodb://localhost:27017/ai-learning-coach
- MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/ai-learning-coach?retryWrites=true&w=majority

DATABASE STRUCTURE:
- students: Stores student user information and weak areas
- problemHistories: Tracks all problem-solving activities and results
*/

// For detailed database schema documentation, see each model file in /models folder
// Models: Student.js, ProblemHistory.js
