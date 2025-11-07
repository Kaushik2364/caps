import api from '../config/api';

export const authService = {
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      return response.data;
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  },

  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      // Handle both string token and object response
      const token = typeof response.data === 'string' 
        ? response.data 
        : response.data?.token || response.data;
      
      if (!token) {
        throw new Error('No token received from server');
      }
      
      localStorage.setItem('token', token);
      
      // Verify token was stored
      const storedToken = localStorage.getItem('token');
      if (!storedToken || storedToken !== token) {
        throw new Error('Failed to store authentication token');
      }
      
      return token;
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('token');
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  getToken: () => {
    return localStorage.getItem('token');
  },

  validateToken: async () => {
    try {
      const response = await api.get('/auth/validate');
      return response.data === true;
    } catch (error) {
      console.error('Token validation error:', error);
      return false;
    }
  },
};

