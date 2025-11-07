import api from '../config/api';

export const planService = {
  getAll: async () => {
    try {
      const response = await api.get('/customers/plans');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching plans:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/customers/plans/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching plan ${id}:`, error);
      throw error;
    }
  },

  create: async (plan) => {
    try {
      const response = await api.post('/customers/plans', plan);
      return response.data;
    } catch (error) {
      console.error('Error creating plan:', error);
      throw error;
    }
  },

  update: async (id, plan) => {
    try {
      const response = await api.put(`/customers/plans/${id}`, plan);
      return response.data;
    } catch (error) {
      console.error(`Error updating plan ${id}:`, error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/customers/plans/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting plan ${id}:`, error);
      throw error;
    }
  },
};

