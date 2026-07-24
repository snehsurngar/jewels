import api from './api';

// Generate native UUID v4 using Crypto API
const generateUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};

export const inquiryService = {
  submitInquiry: (data) =>
    api.post('/inquiries', data, {
      headers: { 'X-Idempotency-Key': generateUUID() },
    }),
  getInquiries: (params) => api.get('/inquiries', { params }),
  getInquiry: (id) => api.get(`/inquiries/${id}`),
  updateStatus: (id, status) => api.patch(`/inquiries/${id}`, { status }),
  deleteInquiry: (id) => api.delete(`/inquiries/${id}`),
};
