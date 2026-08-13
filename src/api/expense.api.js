import api from './axios';

export const getExpensesApi = async (params = {}) => {
  const response = await api.get('/expenses', { params });
  return response.data;
};

export const getExpenseByIdApi = async (id) => {
  const response = await api.get(`/expenses/${id}`);
  return response.data;
};

export const createExpenseApi = async (expenseData) => {
  const response = await api.post('/expenses', expenseData);
  return response.data;
};

export const updateExpenseApi = async (id, expenseData) => {
  const response = await api.put(`/expenses/${id}`, expenseData);
  return response.data;
};

export const deleteExpenseApi = async (id) => {
  const response = await api.delete(`/expenses/${id}`);
  return response.data;
};

export const getExpenseStatsApi = async (startDate, endDate) => {
  const response = await api.get('/expenses/stats/category-summary', {
    params: { startDate, endDate },
  });
  return response.data;
};