import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('nf_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

export const saveUserProfile = (data) => api.post('/users', data);
export const getUserProfile = (id) => api.get(`/users/${id}`);

export const generatePlan = (data) => api.post('/plan/generate', data);
export const downloadPlanPdf = (planId) =>
  api.get(`/plan/pdf/${planId}`, { responseType: 'blob' });
export const emailPlan = (data) => api.post('/plan/email', data);

export default api;


