import api from './api';

export const templateService = {
  getTemplates: async () => {
    const response = await api.get('/templates');
    return response.data;
  },

  getTemplateDetails: async (templateId) => {
    const response = await api.get(`/templates/${templateId}`);
    return response.data;
  }
};