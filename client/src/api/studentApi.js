import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---- Students ----

export const getStudents = (params = {}) =>
  api.get('/students', { params }).then(res => res.data);

export const getStudentById = (id) =>
  api.get(`/students/${id}`).then(res => res.data);

export const createStudent = (formData) =>
  api.post('/students', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(res => res.data);

export const updateStudent = (id, formData) =>
  api.put(`/students/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(res => res.data);

export const deleteStudent = (id) =>
  api.delete(`/students/${id}`).then(res => res.data);

// ---- Analytics ----

export const getSummary = () =>
  api.get('/analytics/summary').then(res => res.data);

export const getActivityLogs = (limit = 20) =>
  api.get('/analytics/activity-logs', { params: { limit } }).then(res => res.data);

export const getCourses = () =>
  api.get('/analytics/courses').then(res => res.data);

export default api;
