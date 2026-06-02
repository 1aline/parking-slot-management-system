import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

export const carAPI = {
  create: (data) => API.post('/cars', data),
  getAll: () => API.get('/cars'),
  getOne: (id) => API.get(`/cars/${id}`)
};

export const slotAPI = {
  create: (data) => API.post('/slots', data),
  getAll: () => API.get('/slots'),
  getAvailable: () => API.get('/slots/available'),
  update: (id, data) => API.put(`/slots/${id}`, data)
};

export const recordAPI = {
  create: (data) => API.post('/records', data),
  getAll: () => API.get('/records'),
  getActive: () => API.get('/records/active'),
  getOne: (id) => API.get(`/records/${id}`),
  update: (id, data) => API.put(`/records/${id}`, data),
  delete: (id) => API.delete(`/records/${id}`)
};

export const paymentAPI = {
  create: (data) => API.post('/payments', data),
  getAll: () => API.get('/payments')
};

export const billAPI = {
  getAll: () => API.get('/bills'),
  getOne: (recordId) => API.get(`/bills/${recordId}`)
};

export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (email, password) => API.post('/auth/login', { email, password }),
  logout: () => API.post('/auth/logout'),
  getMe: () => API.get('/auth/me'),
  updateProfile: (data) => API.put('/auth/profile', data),
  resetPassword: (email, newPassword) => API.post('/auth/reset-password', { email, newPassword })
};

export default API;
