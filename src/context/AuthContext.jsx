import React, { createContext, useState, useEffect, useContext } from 'react';
import { 
  login as authLogin, 
  register as authRegister,
  clearSession,
  isAuthenticated,
  validateSession,
  getCurrentUser,
  checkInactivity
} from '../utils/auth';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      try {
        if (checkInactivity()) {
          clearSession();
          setUser(null);
          window.location.href = '/login?session=expired';
          return;
        }
        
        const sessionValid = validateSession();
        
        if (sessionValid && isAuthenticated()) {
          const userData = getCurrentUser();
          setUser(userData);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error verificando autenticación:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();

    const interval = setInterval(() => {
      if (isAuthenticated()) {
        checkAuth();
      }
    }, 60 * 1000);
    
    return () => clearInterval(interval);
  }, []);

  const login = async (credentials) => {
    try {
      const userData = await authLogin(credentials);
      setUser(userData);
      return { success: true, user: userData };
    } catch (error) {
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const newUser = await authRegister(userData);
      setUser(newUser);
      return { success: true, user: newUser };
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    clearSession();
    setUser(null);
    window.location.href = '/login';
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: () => user !== null && isAuthenticated()
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};