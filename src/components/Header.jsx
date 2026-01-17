import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-icon">🤖</span>
            <span className="logo-text">CRONO BOT</span>
          </Link>

          {/* Navegación Desktop */}
          <nav className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <Link to="/" className="nav-link">Inicio</Link>
            <Link to="/courses" className="nav-link">Cursos</Link>
            <Link to="/about" className="nav-link">Nosotros</Link>
            
            {isAuthenticated() ? (
              <>
                <Link to="/dashboard" className="nav-link">Dashboard</Link>
                <span className="user-name">👤 {user?.name}</span>
                <button onClick={handleLogout} className="logout-btn">
                  Cerrar Sesión
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="nav-link">Iniciar Sesión</Link>
                <Link to="/register" className="btn-register">Registrarse</Link>
              </>
            )}
          </nav>

          {/* Menú móvil */}
          <button 
            className="menu-toggle" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="hamburger"></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;