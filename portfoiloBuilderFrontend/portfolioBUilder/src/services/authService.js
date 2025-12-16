import api from './api';

export const authService = {
  googleAuth: async (token) => {
    const response = await api.post('/auth/google', { token });
    return response.data;
  },

  getMe: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  }
};