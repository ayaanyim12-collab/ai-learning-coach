import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar({ user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/dashboard" className="navbar-logo">
          <span className="logo-icon">🤖</span>
          AI Learning Coach
        </Link>
        <div className="nav-menu">
          <Link to="/dashboard" className="nav-link">Dashboard</Link>
          <Link to="/history" className="nav-link">History</Link>
          <Link to="/recommendations" className="nav-link">Recommendations</Link>
          <Link to="/study-plan" className="nav-link">Study Plan</Link>
          <Link to="/exam-prep" className="nav-link">Exam Prep</Link>
        </div>
        <div className="nav-user">
          <span className="user-name">{user?.name}</span>
          <button className="logout-btn" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
