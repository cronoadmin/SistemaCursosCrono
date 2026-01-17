import CryptoJS from 'crypto-js';

const SECRET_KEY = import.meta.env.VITE_ENCRYPTION_KEY || 'sistema-cursos-seguro-2024';

// Encriptar datos
export const encryptData = (data) => {
  return CryptoJS.AES.encrypt(JSON.stringify(data), SECRET_KEY).toString();
};

// Desencriptar datos
export const decryptData = (ciphertext) => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, SECRET_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    return JSON.parse(decrypted);
  } catch (error) {
    console.error('Error desencriptando datos:', error);
    return null;
  }
};

// Validar sesión
export const validateSession = () => {
  try {
    const sessionToken = localStorage.getItem('session_token');
    const sessionExpiry = localStorage.getItem('session_expiry');
    
    if (!sessionToken || !sessionExpiry) {
      return false;
    }
    
    const now = new Date().getTime();
    if (now > parseInt(sessionExpiry)) {
      clearSession();
      return false;
    }
    
    const decrypted = decryptData(sessionToken);
    if (!decrypted || !decrypted.userId || !decrypted.timestamp) {
      return false;
    }
    
    if (now > (parseInt(sessionExpiry) - 15 * 60 * 1000)) {
      renewSession(decrypted.userId);
    }
    
    localStorage.setItem('last_activity', now.toString());
    
    return true;
  } catch (error) {
    console.error('Error validando sesión:', error);
    return false;
  }
};

// Crear sesión
export const createSession = (userData) => {
  try {
    const sessionData = {
      userId: userData.id,
      email: userData.email,
      timestamp: new Date().getTime(),
      userAgent: navigator.userAgent
    };
    
    const encryptedSession = encryptData(sessionData);
    const expiryTime = new Date().getTime() + (24 * 60 * 60 * 1000);
    
    localStorage.setItem('session_token', encryptedSession);
    localStorage.setItem('session_expiry', expiryTime.toString());
    
    const safeUserData = {
      id: userData.id,
      name: userData.name,
      email: userData.email,
      role: userData.role || 'student',
      createdAt: userData.createdAt
    };
    localStorage.setItem('user_data', JSON.stringify(safeUserData));
    
    localStorage.setItem('last_activity', new Date().getTime().toString());
    
    return true;
  } catch (error) {
    console.error('Error creando sesión:', error);
    return false;
  }
};

// Renovar sesión
export const renewSession = (userId) => {
  try {
    const sessionData = {
      userId: userId,
      timestamp: new Date().getTime(),
      userAgent: navigator.userAgent
    };
    
    const encryptedSession = encryptData(sessionData);
    const expiryTime = new Date().getTime() + (24 * 60 * 60 * 1000);
    
    localStorage.setItem('session_token', encryptedSession);
    localStorage.setItem('session_expiry', expiryTime.toString());
    localStorage.setItem('last_activity', new Date().getTime().toString());
    
    return true;
  } catch (error) {
    console.error('Error renovando sesión:', error);
    return false;
  }
};

// Limpiar sesión
export const clearSession = () => {
  localStorage.removeItem('session_token');
  localStorage.removeItem('session_expiry');
  localStorage.removeItem('user_data');
  localStorage.removeItem('last_activity');
  localStorage.removeItem('login_attempts');
};

// Logout (alias para clearSession)
export const logout = () => {
  clearSession();
};

// Verificar autenticación
export const isAuthenticated = () => {
  return validateSession();
};

// Login
export const login = async (credentials) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (!credentials.email || !credentials.password) {
          reject(new Error('Email y contraseña son requeridos'));
          return;
        }
        
        if (credentials.password.length < 8) {
          reject(new Error('La contraseña debe tener al menos 8 caracteres'));
          return;
        }
        
        const userData = {
          id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
          email: credentials.email,
          name: credentials.email.split('@')[0],
          role: 'student',
          createdAt: new Date().toISOString()
        };
        
        if (createSession(userData)) {
          resolve(userData);
        } else {
          reject(new Error('Error al crear la sesión'));
        }
      } catch (error) {
        reject(new Error('Error en el proceso de autenticación'));
      }
    }, 800);
  });
};

// Registrar usuario
export const register = async (userData) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      try {
        if (!userData.name || !userData.email || !userData.password) {
          reject(new Error('Todos los campos son requeridos'));
          return;
        }
        
        if (userData.password.length < 8) {
          reject(new Error('La contraseña debe tener al menos 8 caracteres'));
          return;
        }
        
        if (userData.password !== userData.confirmPassword) {
          reject(new Error('Las contraseñas no coinciden'));
          return;
        }
        
        const newUser = {
          id: 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
          email: userData.email,
          name: userData.name,
          role: 'student',
          createdAt: new Date().toISOString()
        };
        
        if (createSession(newUser)) {
          resolve(newUser);
        } else {
          reject(new Error('Error al crear la sesión'));
        }
      } catch (error) {
        reject(new Error('Error en el proceso de registro'));
      }
    }, 800);
  });
};

// Obtener datos del usuario actual
export const getCurrentUser = () => {
  try {
    const userData = localStorage.getItem('user_data');
    return userData ? JSON.parse(userData) : null;
  } catch (error) {
    console.error('Error obteniendo usuario:', error);
    return null;
  }
};

// Verificar inactividad
export const checkInactivity = () => {
  const lastActivity = localStorage.getItem('last_activity');
  if (!lastActivity) return false;
  
  const now = new Date().getTime();
  const inactiveTime = now - parseInt(lastActivity);
  const maxInactiveTime = 30 * 60 * 1000;
  
  return inactiveTime > maxInactiveTime;
};