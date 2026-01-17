import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../pages/AuthPages.css';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const from = location.state?.from?.pathname || '/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (!formData.name.trim()) throw new Error('Nombre requerido');
      if (!formData.email.trim()) throw new Error('Email requerido');
      if (!formData.password) throw new Error('Contraseña requerida');
      if (formData.password.length < 6) throw new Error('Mínimo 6 caracteres');
      if (formData.password !== formData.confirmPassword) throw new Error('Contraseñas no coinciden');
      if (!termsAccepted) throw new Error('Acepta los términos');
      
      await register(formData);
      navigate(from, { replace: true });
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <h1>Únete a CRONO BOT</h1>
          <p>Crea tu cuenta y comienza hoy mismo.</p>
          <div className="features-list">
            <div className="feature-item">
              <span>✅</span>
              <span>Acceso inmediato</span>
            </div>
            <div className="feature-item">
              <span>✅</span>
              <span>Contenido actualizado</span>
            </div>
            <div className="feature-item">
              <span>✅</span>
              <span>Soporte personalizado</span>
            </div>
          </div>
        </div>
        
        <div className="auth-right">
          <div className="auth-form-container">
            <h2>Crear Cuenta</h2>
            <p className="form-subtitle">Regístrate en minutos</p>
            
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label htmlFor="name">Nombre completo</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Tu nombre"
                  disabled={loading}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  placeholder="tu@email.com"
                  disabled={loading}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Contraseña</label>
                <input
                  type="password"
                  id="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  placeholder="Mínimo 6 caracteres"
                  disabled={loading}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirmar contraseña</label>
                <input
                  type="password"
                  id="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                  placeholder="Repite tu contraseña"
                  disabled={loading}
                  required
                />
              </div>
              
              <label className="checkbox-label" style={{marginTop: '0.5rem'}}>
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  disabled={loading}
                />
                <span style={{fontSize: '0.85rem'}}>
                  Acepto los <Link to="/terms" className="switch-link">términos</Link>
                </span>
              </label>
              
              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error}
                </div>
              )}
              
              <button 
                type="submit" 
                className="btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner"></span>
                    Creando cuenta...
                  </>
                ) : (
                  'Crear Cuenta'
                )}
              </button>
              
              <div className="auth-switch">
                ¿Ya tienes cuenta?
                <Link 
                  to="/login" 
                  className="switch-link"
                  state={{ from }}
                >
                  Inicia sesión aquí
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;