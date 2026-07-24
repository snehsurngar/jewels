import api from './api';

export const dashboardService = {
  getStats: () => api.get('/admin/dashboard'),
  getAuditLogs: (params) => api.get('/admin/audit-logs', { params }),
  getLoginHistory: () => api.get('/admin/login-history'),
};
