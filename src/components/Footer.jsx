import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="logo">
              <span className="logo-icon">🤖</span>
              <span className="logo-text">CRONO BOT</span>
            </div>
            <p>Plataforma de aprendizaje en línea especializada en tecnología.</p>
          </div>
          
          <div className="footer-section">
            <h3>Enlaces rápidos</h3>
            <Link to="/courses">Cursos</Link>
            <Link to="/about">Nosotros</Link>
            <Link to="/contact">Contacto</Link>
          </div>
          
          <div className="footer-section">
            <h3>Legal</h3>
            <Link to="/terms">Términos</Link>
            <Link to="/privacy">Privacidad</Link>
            <Link to="/cookies">Cookies</Link>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© {currentYear} CRONO BOT. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;