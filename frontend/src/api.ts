import axios from 'axios';
import type { Expense, ExpenseCreate, Category } from './types';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Token ${token}`;
  }
  return config;
});

export const authApi = {
  login: async (username: string, password: string) => {
    const response = await api.post('/auth/login/', { username, password });
    localStorage.setItem('token', response.data.token);
    return response.data;
  },

  register: async (username: string, password: string) => {
    const response = await api.post('/auth/register', { username, password });
    localStorage.setItem('token', response.data.token);
    return response.data;
  },

  logout: async () => {
    await api.post('/auth/logout');
    localStorage.removeItem('token');
  },
};

export const expensesApi = {
  list: async (): Promise<Expense[]> => {
    const response = await api.get('/expenses/');
    return response.data;
  },

  create: async (data: ExpenseCreate): Promise<Expense> => {
    const response = await api.post('/expenses/', data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/expenses/${id}/`);
  },

  approve: async (id: number): Promise<Expense> => {
    const response = await api.post(`/expenses/${id}/approve/`);
    return response.data;
  },

  get: async (id: number): Promise<Expense> => {
    const response = await api.get(`/expenses/${id}/`);
    return response.data;
  },

  update: async (id: number, data: ExpenseCreate): Promise<Expense> => {
    const response = await api.put(`/expenses/${id}/`, data);
    return response.data;
  }
};

export const categoriesApi = {
  list: async (): Promise<Category[]> => {
    const response = await api.get('/categories/');
    return response.data;
  },
};
