import api from '../config/api';

export const customerService = {
  getAll: async () => {
    try {
      const response = await api.get('/customers');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching customers:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/customers/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching customer ${id}:`, error);
      throw error;
    }
  },

  create: async (customer) => {
    try {
      const response = await api.post('/customers', customer);
      return response.data;
    } catch (error) {
      console.error('Error creating customer:', error);
      throw error;
    }
  },

  update: async (id, customer) => {
    try {
      const response = await api.put(`/customers/${id}`, customer);
      return response.data;
    } catch (error) {
      console.error(`Error updating customer ${id}:`, error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/customers/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting customer ${id}:`, error);
      throw error;
    }
  },

  assignPlan: async (customerId, planId) => {
    try {
      const response = await api.put(`/customers/${customerId}/plan/${planId}`);
      return response.data;
    } catch (error) {
      console.error(`Error assigning plan to customer ${customerId}:`, error);
      throw error;
    }
  },

  getCustomerPlan: async (customerId) => {
    try {
      const response = await api.get(`/customers/${customerId}/plan`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching plan for customer ${customerId}:`, error);
      throw error;
    }
  },
};

