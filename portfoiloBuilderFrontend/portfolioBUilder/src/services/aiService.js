import api from './api';

export const aiService = {
  processCommand: async (command, siteData, styles) => {
    const response = await api.post('/ai-edit', {
      command: command,
      site_data: siteData,
      styles: styles
    });
    return response.data;
  }
};