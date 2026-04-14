import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useThemeStore } from '../../store/themeStore';
import './Layout.css';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useThemeStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="layout">
      <header className="header">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-icon">🌐</span>
            <span className="logo-text">Unified Data Hub</span>
          </Link>

          {user && (
            <nav className="nav">
              <Link to="/" className={isActive('/') ? 'nav-link active' : 'nav-link'}>
                Dashboard
              </Link>
              <Link to="/users" className={isActive('/users') ? 'nav-link active' : 'nav-link'}>
                Users
              </Link>
              <Link to="/crypto" className={isActive('/crypto') ? 'nav-link active' : 'nav-link'}>
                Crypto
              </Link>
              <Link to="/weather" className={isActive('/weather') ? 'nav-link active' : 'nav-link'}>
                Weather
              </Link>
              <Link to="/pokemon" className={isActive('/pokemon') ? 'nav-link active' : 'nav-link'}>
                Pokémon
              </Link>
              <Link to="/dogs" className={isActive('/dogs') ? 'nav-link active' : 'nav-link'}>
                Dogs
              </Link>
            </nav>
          )}

          <div className="header-actions">
            <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            {user && (
              <>
                <div className="user-info">
                  <img src={user.image} alt={user.firstName} className="user-avatar" />
                  <span className="user-name">
                    {user.firstName} {user.lastName}
                  </span>
                </div>
                <button className="logout-button" onClick={handleLogout}>
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="main-content">{children}</main>

      <footer className="footer">
        <p>© 2026 Unified Data Hub - Built with React, Zustand & React Query</p>
      </footer>
    </div>
  );
};

export default Layout;
