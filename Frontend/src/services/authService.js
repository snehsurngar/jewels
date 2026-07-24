import api from './api';

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials),
  verify2FA: (data) => api.post('/auth/verify-2fa', data),
  setup2FA: () => api.post('/auth/setup-2fa'),
  confirm2FA: (data) => api.post('/auth/confirm-2fa', data),
  refreshToken: () => api.post('/auth/refresh-token'),
  logout: () => api.post('/auth/logout'),
  checkAuth: () => api.get('/auth/check'),
  getProfile: () => api.get('/auth/profile'),
};
