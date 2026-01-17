import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <div className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1>Conviértete en <span className="highlight">QA Tester Profesional</span></h1>
          <p className="subtitle">
            Aprende testing manual y automation con herramientas actuales del mercado. 
            <strong> +80% de nuestros egresados aplican exitosamente a trabajos de QA.</strong>
          </p>
          
          <div className="features">
            <div className="feature">
              <span className="feature-icon">✅</span>
              <span>Certificado de finalización</span>
            </div>
            <div className="feature">
              <span className="feature-icon">✅</span>
              <span>Clases online en vivo con expertos</span>
            </div>
            <div className="feature">
              <span className="feature-icon">✅</span>
              <span>Materiales de estudio descargables</span>
            </div>
          </div>
          
          <div className="cta-buttons">
            <button className="btn-primary">Comenzar Ahora →</button>
            <button className="btn-secondary">Solicitar Plan de Estudios</button>
          </div>
        </div>
        
        <div className="stats-highlights">
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Práctico</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">0</span>
            <span className="stat-label">Experiencia Requerida</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;