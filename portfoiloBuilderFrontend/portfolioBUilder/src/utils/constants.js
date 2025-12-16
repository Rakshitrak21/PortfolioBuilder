export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const STEPS = {
  AUTH: 'auth',
  INPUT: 'input',
  TEMPLATE: 'template',
  PREVIEW: 'preview',
  EXPORT: 'export'
};

export const MAX_RANDOM_TEMPLATES = 3;