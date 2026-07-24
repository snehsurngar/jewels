import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check auth state on mount
  useEffect(() => {
    const checkAuthStatus = async () => {
      try {
        const response = await authService.checkAuth();
        if (response.data?.data?.admin) {
          setAdmin(response.data.data.admin);
        }
      } catch (error) {
        setAdmin(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const login = async (credentials) => {
    const response = await authService.login(credentials);
    const data = response.data;
    if (data.data?.token) {
      localStorage.setItem('adminToken', data.data.token);
    }
    if (!data.requires2FA && data.data?.admin) {
      setAdmin(data.data.admin);
    }
    return data;
  };

  const verify2FA = async (data) => {
    const response = await authService.verify2FA(data);
    if (response.data?.data?.token) {
      localStorage.setItem('adminToken', response.data.data.token);
    }
    if (response.data?.data?.admin) {
      setAdmin(response.data.data.admin);
    }
    return response.data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('adminToken');
      setAdmin(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        loading,
        isAuthenticated: !!admin,
        login,
        verify2FA,
        logout,
        setAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
