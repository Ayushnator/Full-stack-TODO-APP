import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Services
export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getCurrentUser: () => apiClient.get('/auth/me'),
};

// Todo Services
export const todoService = {
  getTodos: () => apiClient.get('/todos'),
  getTodoById: (id) => apiClient.get(`/todos/${id}`),
  createTodo: (data) => apiClient.post('/todos', data),
  updateTodo: (id, data) => apiClient.put(`/todos/${id}`, data),
  deleteTodo: (id) => apiClient.delete(`/todos/${id}`),
};

// Admin Services
export const adminService = {
  getAllUsers: () => apiClient.get('/admin/users'),
  getAllTodos: () => apiClient.get('/admin/todos'),
  updateUserRole: (userId, role) =>
    apiClient.patch(`/admin/users/${userId}/role`, { role }),
  getDashboardStats: () => apiClient.get('/admin/stats'),
};

export default apiClient;
