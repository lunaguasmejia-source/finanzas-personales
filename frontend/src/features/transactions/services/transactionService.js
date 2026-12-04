import apiClient from '../../../shared/services/apiClient';

export const getTransactions = async (params) =>
  (await apiClient.get('/transactions', { params })).data;
export const createTransactionRequest = async (data) => (await apiClient.post('/transactions', data)).data;
export const updateTransactionRequest = async (id, data) => (await apiClient.put(`/transactions/${id}`, data)).data;
export const deleteTransactionRequest = async (id) => apiClient.delete(`/transactions/${id}`);