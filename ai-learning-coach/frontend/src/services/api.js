import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  register: (name, email, password) =>
    api.post('/auth/register', { name, email, password }),
  logout: () => api.post('/auth/logout'),
};

// Student endpoints
export const studentAPI = {
  getProfile: () => api.get('/student/profile'),
  updateProfile: (data) => api.put('/student/profile', data),
  getDashboard: () => api.get('/student/dashboard'),
};

// Problem tracking endpoints
export const problemAPI = {
  submitAnswer: (problemId, answer, isCorrect, timeSpent) =>
    api.post('/problems/submit', { problemId, answer, isCorrect, timeSpent }),
  getHistory: (limit = 50) =>
    api.get(`/problems/history?limit=${limit}`),
  getProblemDetail: (problemId) =>
    api.get(`/problems/${problemId}`),
};

// AI Analytics endpoints
export const analyticsAPI = {
  getWrongAnswerAnalysis: () =>
    api.get('/analytics/wrong-answers'),
  getWeakAreas: () =>
    api.get('/analytics/weak-areas'),
  getPersonalizedRecommendations: () =>
    api.get('/analytics/recommendations'),
  generateStudyPlan: (subject, targetDate) =>
    api.post('/analytics/generate-study-plan', { subject, targetDate }),
  generateExamSummary: (examType) =>
    api.post('/analytics/generate-exam-summary', { examType }),
};

export default api;
