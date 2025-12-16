import api from './api';

export const generatorService = {
  parseResume: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post('/parse-resume', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
    return response.data;
  },

  generatePreview: async (siteData, templateId, styles) => {
    const response = await api.post('/generate-preview', {
      site_data: siteData,
      template_id: templateId,
      styles: styles
    });
    return response.data;
  },

  downloadPortfolio: async (siteData, templateId, styles) => {
    const response = await api.post('/generate/portfolio', {
      site_data: siteData,
      template_id: templateId,
      styles: styles
    }, { responseType: 'blob' });
    return response.data;
  },

  downloadResume: async (siteData, templateId, styles) => {
    const response = await api.post('/generate/resume', {
      site_data: siteData,
      template_id: templateId,
      styles: styles
    }, { responseType: 'blob' });
    return response.data;
  },

  downloadReadme: async (siteData, templateId, styles) => {
    const response = await api.post('/generate/readme', {
      site_data: siteData,
      template_id: templateId,
      styles: styles
    }, { responseType: 'blob' });
    return response.data;
  },

  downloadCoverLetter: async (siteData, templateId, styles, company, role) => {
    const response = await api.post('/generate/cover-letter', {
      site_data: siteData,
      template_id: templateId,
      styles: styles
    }, {
      params: { company, role },
      responseType: 'blob'
    });
    return response.data;
  }
};