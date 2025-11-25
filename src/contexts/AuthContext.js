import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      // In a real app, you'd verify the token with the backend
      setUser({
        id: '1',
        username: 'demo_user',
        email: 'demo@example.com',
        avatar: null,
        reputation: 1250,
        joinDate: '2023-01-15'
      });
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      // Mock login - replace with actual API call
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            data: {
              token: 'mock_jwt_token',
              user: {
                id: '1',
                username: 'demo_user',
                email: email,
                avatar: null,
                reputation: 1250,
                joinDate: '2023-01-15'
              }
            }
          });
        }, 1000);
      });

      const { token, user } = response.data;
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const register = async (username, email, password) => {
    try {
      // Mock registration - replace with actual API call
      const response = await new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            data: {
              token: 'mock_jwt_token',
              user: {
                id: '2',
                username: username,
                email: email,
                avatar: null,
                reputation: 0,
                joinDate: new Date().toISOString().split('T')[0]
              }
            }
          });
        }, 1000);
      });

      const { token, user } = response.data;
      localStorage.setItem('token', token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setUser(user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};