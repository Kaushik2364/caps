import api from '../config/api';

export const notificationService = {
  send: async (request) => {
    const response = await api.post('/notifications/send', request);
    return response.data;
  },
};

