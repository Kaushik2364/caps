import api from '../config/api';

export const dunningService = {
  // Rules
  getAllRules: async () => {
    try {
      const response = await api.get('/rules');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching rules:', error);
      throw error;
    }
  },

  getRuleById: async (id) => {
    try {
      const response = await api.get(`/rules/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching rule ${id}:`, error);
      throw error;
    }
  },

  createRule: async (rule) => {
    try {
      const response = await api.post('/rules', rule);
      return response.data;
    } catch (error) {
      console.error('Error creating rule:', error);
      throw error;
    }
  },

  updateRule: async (id, rule) => {
    try {
      const response = await api.put(`/rules/${id}`, rule);
      return response.data;
    } catch (error) {
      console.error(`Error updating rule ${id}:`, error);
      throw error;
    }
  },

  deleteRule: async (id) => {
    try {
      const response = await api.delete(`/rules/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error deleting rule ${id}:`, error);
      throw error;
    }
  },

  // Events
  getAllEvents: async () => {
    try {
      const response = await api.get('/events');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching events:', error);
      throw error;
    }
  },

  getEventsByCustomer: async (customerId) => {
    try {
      const response = await api.get(`/events/customer/${customerId}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error(`Error fetching events for customer ${customerId}:`, error);
      throw error;
    }
  },

  recordEvent: async (event) => {
    try {
      const response = await api.post('/events', event);
      return response.data;
    } catch (error) {
      console.error('Error recording event:', error);
      throw error;
    }
  },

  // Curing
  getAllCuringActions: async () => {
    try {
      const response = await api.get('/curing');
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error('Error fetching curing actions:', error);
      throw error;
    }
  },

  getCuringByCustomer: async (customerId) => {
    try {
      const response = await api.get(`/curing/customer/${customerId}`);
      return Array.isArray(response.data) ? response.data : [];
    } catch (error) {
      console.error(`Error fetching curing actions for customer ${customerId}:`, error);
      throw error;
    }
  },

  triggerCuring: async (action) => {
    try {
      const response = await api.post('/curing', action);
      return response.data;
    } catch (error) {
      console.error('Error triggering curing action:', error);
      throw error;
    }
  },
};

