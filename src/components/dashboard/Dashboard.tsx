import React from 'react';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const user = useAuthStore((state) => state.user);

  return (
    <div className="dashboard">
      <div className="welcome-section">
        <h1 className="welcome-title">
          Welcome back, {user?.firstName}! 👋
        </h1>
        <p className="welcome-subtitle">
          Explore your unified data hub with real-time information from multiple sources
        </p>
      </div>

      <div className="dashboard-grid">
        <Link to="/users" className="dashboard-card users-card">
          <div className="card-icon">👥</div>
          <h2 className="card-title">Users</h2>
          <p className="card-description">
            Browse users, view their posts, and read comments
          </p>
          <div className="card-footer">
            <span className="card-link">Explore Users →</span>
          </div>
        </Link>

        <Link to="/crypto" className="dashboard-card crypto-card">
          <div className="card-icon">₿</div>
          <h2 className="card-title">Cryptocurrency</h2>
          <p className="card-description">
            Track real-time crypto prices and market data
          </p>
          <div className="card-footer">
            <span className="card-link">View Markets →</span>
          </div>
        </Link>

        <Link to="/weather" className="dashboard-card weather-card">
          <div className="card-icon">🌤️</div>
          <h2 className="card-title">Weather</h2>
          <p className="card-description">
            Get current weather information for cities worldwide
          </p>
          <div className="card-footer">
            <span className="card-link">Check Weather →</span>
          </div>
        </Link>

        <Link to="/pokemon" className="dashboard-card pokemon-card">
          <div className="card-icon">🎮</div>
          <h2 className="card-title">Pokémon</h2>
          <p className="card-description">
            Explore the first generation of Pokémon with detailed stats
          </p>
          <div className="card-footer">
            <span className="card-link">Browse Pokémon →</span>
          </div>
        </Link>

        <Link to="/dogs" className="dashboard-card dogs-card">
          <div className="card-icon">🐕</div>
          <h2 className="card-title">Dog Gallery</h2>
          <p className="card-description">
            Enjoy random adorable dog pictures to brighten your day
          </p>
          <div className="card-footer">
            <span className="card-link">View Dogs →</span>
          </div>
        </Link>
      </div>

      <div className="stats-section">
        <h2 className="stats-title">Platform Features</h2>
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">⚡</div>
            <div className="stat-value">Real-time</div>
            <div className="stat-label">Data Updates</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🔄</div>
            <div className="stat-value">Auto-Sync</div>
            <div className="stat-label">Background Refresh</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎨</div>
            <div className="stat-value">Dark/Light</div>
            <div className="stat-label">Theme Support</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📱</div>
            <div className="stat-value">Responsive</div>
            <div className="stat-label">Mobile Friendly</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-value">5+ APIs</div>
            <div className="stat-label">Integrated Services</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✨</div>
            <div className="stat-value">Creative</div>
            <div className="stat-label">Extra Features</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
