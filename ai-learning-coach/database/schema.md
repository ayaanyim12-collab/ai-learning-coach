/*
DATABASE SCHEMA DOCUMENTATION

=== STUDENT COLLECTION ===
Fields:
  - _id: ObjectId (MongoDB auto-generated)
  - name: String (Student name)
  - email: String (Unique email for login)
  - password: String (Hashed password)
  - joinedAt: Date (Registration timestamp)
  - weakAreas: Array<String> (List of problem areas identified by AI)
  - preferences: Object
    - studyStyle: String (visual, auditory, kinesthetic)
    - difficulty: String (easy, medium, hard)
    - dailyGoal: Number (minutes)

Example Document:
{
  "_id": ObjectId("..."),
  "name": "John Doe",
  "email": "john@example.com",
  "password": "hashedpassword",
  "joinedAt": ISODate("2024-04-15T10:30:00Z"),
  "weakAreas": ["Calculus", "Quantum Mechanics"],
  "preferences": {
    "studyStyle": "visual",
    "difficulty": "medium",
    "dailyGoal": 120
  }
}

=== PROBLEM_HISTORY COLLECTION ===
Fields:
  - _id: ObjectId (MongoDB auto-generated)
  - studentId: ObjectId (Reference to Student)
  - problemId: String (Problem identifier)
  - category: String (Subject/Topic category)
  - difficulty: String (easy, medium, hard)
  - answer: String (User's response)
  - correctAnswer: String (Expected answer)
  - isCorrect: Boolean
  - timeSpent: Number (in seconds)
  - solvedAt: Date (When problem was solved)
  - userAnswer: String (User's answer for reference)

Example Document:
{
  "_id": ObjectId("..."),
  "studentId": ObjectId("..."),
  "problemId": "P001",
  "category": "Mathematics",
  "difficulty": "medium",
  "answer": "42",
  "correctAnswer": "42",
  "isCorrect": true,
  "timeSpent": 120,
  "solvedAt": ISODate("2024-04-15T11:00:00Z"),
  "userAnswer": "42"
}

=== INDEXES ===
Recommended indexes for better query performance:
- students: email (unique)
- problemHistories: studentId, category, difficulty
*/
