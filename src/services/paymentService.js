import api from '../config/api';

export const paymentService = {
  getAll: async () => {
    try {
      const response = await api.get('/payments');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching payments:', error);
      throw error;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/payments/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching payment ${id}:`, error);
      throw error;
    }
  },

  getByCustomer: async (customerId) => {
    try {
      const response = await api.get(`/payments/customer/${customerId}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error(`Error fetching payments for customer ${customerId}:`, error);
      throw error;
    }
  },

  create: async (payment) => {
    try {
      const response = await api.post('/payments', payment);
      return response.data;
    } catch (error) {
      console.error('Error creating payment:', error);
      throw error;
    }
  },

  update: async (id, payment) => {
    try {
      const response = await api.put(`/payments/${id}`, payment);
      return response.data;
    } catch (error) {
      console.error(`Error updating payment ${id}:`, error);
      throw error;
    }
  },

  delete: async (id) => {
    try {
      const response = await api.delete(`/payments/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting payment ${id}:`, error);
      throw error;
    }
  },
};

