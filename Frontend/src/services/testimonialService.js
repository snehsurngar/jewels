import api from './api';

export const testimonialService = {
  getApproved: () => api.get('/testimonials'),
  getAll: (params) => api.get('/testimonials/all', { params }),
  createTestimonial: (formData) =>
    api.post('/testimonials', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  updateTestimonial: (id, formData) =>
    api.put(`/testimonials/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteTestimonial: (id) => api.delete(`/testimonials/${id}`),
};
