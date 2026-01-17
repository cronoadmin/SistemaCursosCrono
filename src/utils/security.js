// Sanitizar entrada de usuario
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  
  return input
    .trim()
    .replace(/[<>]/g, '') // Eliminar tags HTML
    .replace(/javascript:/gi, '') // Eliminar javascript:
    .replace(/on\w+=/gi, ''); // Eliminar eventos
};

// Validar email
export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Validar contraseña
export const validatePassword = (password) => {
  // Mínimo 8 caracteres, al menos una letra y un número
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
  return passwordRegex.test(password);
};

// Prevenir ataques de fuerza bruta
export const trackLoginAttempts = () => {
  const attempts = parseInt(localStorage.getItem('login_attempts') || '0');
  const lastAttempt = localStorage.getItem('last_login_attempt');
  const now = new Date().getTime();
  
  // Resetear intentos después de 15 minutos
  if (lastAttempt && (now - parseInt(lastAttempt)) > 15 * 60 * 1000) {
    localStorage.setItem('login_attempts', '1');
    localStorage.setItem('last_login_attempt', now.toString());
    return 1;
  }
  
  const newAttempts = attempts + 1;
  localStorage.setItem('login_attempts', newAttempts.toString());
  localStorage.setItem('last_login_attempt', now.toString());
  
  return newAttempts;
};

// Verificar si hay demasiados intentos
export const isRateLimited = () => {
  const attempts = parseInt(localStorage.getItem('login_attempts') || '0');
  return attempts >= 5; // Bloquear después de 5 intentos
};

// Generar token CSRF
export const generateCSRFToken = () => {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
};

// Validar token CSRF
export const validateCSRFToken = (token) => {
  const storedToken = sessionStorage.getItem('csrf_token');
  return token === storedToken;
};