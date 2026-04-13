# Frontend Setup Guide

## Prerequisites

- Node.js v14+ installed
- npm or yarn package manager

## Installation

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
```

## Available Scripts

### Development Mode
```bash
npm start
```
- Runs the app in development mode
- Open [http://localhost:3000](http://localhost:3000)
- Page reloads on code changes
- Errors display in console and overlay

### Production Build
```bash
npm run build
```
- Builds the app for production in the `build` folder
- Correctly bundles React in production mode
- Optimizes build for best performance

### Testing
```bash
npm test
```
- Launches test runner
- Runs tests in interactive watch mode

## Project Structure

```
src/
├── pages/
│   ├── Login.js           # Login/Register page
│   ├── Dashboard.js       # Student dashboard
│   ├── ProblemHistory.js  # Problem history view
│   ├── Recommendations.js # AI recommendations
│   ├── StudyPlan.js       # Study plan generator
│   └── ExamPrep.js        # Exam preparation
├── components/
│   ├── Navbar.js          # Navigation component
│   └── Navbar.css
├── services/
│   └── api.js             # API service with axios
├── App.js                 # Main App component
├── App.css                # Global styles
├── index.js               # Entry point
└── index.css              # Global CSS
```

## Key Components

### Login Page
- Student registration and login
- Email/password authentication
- JWT token storage

### Dashboard
- Overview of learning statistics
- Recent problem activity
- AI insights and recommendations
- Quick navigation to all features

### Problem History
- View all solved problems
- Filter by status (all/correct/incorrect)
- Problem details and statistics
- Performance metrics

### Recommendations
- Personalized study recommendations
- Weak area identification
- Priority-based suggestions
- Practice recommendations

### Study Plan Generator
- Create custom study plans
- Set target dates
- Weekly schedule breakdown
- AI-generated recommendations

### Exam Preparation
- Exam-specific summaries
- Key concepts overview
- Problem area identification
- Strategy tips

## Configuration

### API Configuration (src/services/api.js)

The API service is pre-configured to:
- Use base URL from `REACT_APP_API_URL` environment variable
- Automatically add JWT token to requests
- Handle authentication errors
- Manage request/response interceptors

### Environment Variables

Create a `.env` file in the frontend directory:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Styling

- Global styles: `src/App.css` and `src/index.css`
- Component-specific styles: Colocated with components
- CSS variables and utility classes available in `App.css`

### Color Scheme
- Primary: #667eea (Purple)
- Secondary: #764ba2 (Dark Purple)
- Success: #27ae60 (Green)
- Error: #e74c3c (Red)
- Background: #f5f5f5 (Light Gray)

## Dependencies

- **react**: UI library
- **react-dom**: DOM rendering
- **react-router-dom**: Client-side routing
- **axios**: HTTP client
- **jwt-decode**: JWT token decoding
- **chart.js**: Chart library
- **react-chartjs-2**: React wrapper for Chart.js

## Testing the Frontend

### 1. Test Login Flow
- Navigate to `/login`
- Register a new account or login
- Check that token is stored in localStorage

### 2. Test Dashboard
- After login, dashboard should show
- Check API calls in Network tab
- Verify stats display correctly

### 3. Test Navigation
- Click navbar links
- Verify protected routes redirect to login if not authenticated
- Check URL changes correctly

### 4. Test API Integration
- Open DevTools Network tab
- Perform actions (submit answer, generate plan)
- Verify API calls are made correctly

## Debugging

### Browser DevTools
- **Console**: Check for JavaScript errors
- **Network**: Monitor API requests/responses
- **Application**: View localStorage and tokens
- **React DevTools**: Inspect component hierarchy

### Common Issues

**Blank page on startup?**
- Check browser console for errors
- Verify backend API is running
- Check `REACT_APP_API_URL` in .env

**API calls failing?**
- Ensure backend is running on port 5000
- Check API URL in .env
- Clear browser cache and localStorage

**Styling not loading?**
- Clear browser cache (`Ctrl+Shift+Delete`)
- Restart development server
- Check CSS file paths

## Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Hosting Service

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm run build
# Drag build folder to Netlify
```

**Traditional Server:**
```bash
# Build files are in build/ folder
# Copy to your web server's public directory
```

## Performance Optimization

1. **Code Splitting**: Routes are lazily loaded
2. **Image Optimization**: Use proper formats
3. **CSS Minification**: Handled by build process
4. **Bundle Analysis**: Use `npm install -g source-map-explorer`

## Available Routes

| Route | Component | Protected |
|-------|-----------|-----------|
| `/login` | Login | ❌ |
| `/dashboard` | Dashboard | ✅ |
| `/history` | ProblemHistory | ✅ |
| `/recommendations` | Recommendations | ✅ |
| `/study-plan` | StudyPlan | ✅ |
| `/exam-prep` | ExamPrep | ✅ |

## Additional Resources

- [React Documentation](https://react.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Axios Documentation](https://axios-http.com/)
- [Create React App Documentation](https://create-react-app.dev/)

---

**Happy Coding! 🚀**
