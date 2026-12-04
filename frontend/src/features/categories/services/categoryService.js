import apiClient from '../../../shared/services/apiClient';

export const getCategories = async () => (await apiClient.get('/categories')).data;
export const createCategoryRequest = async (data) => (await apiClient.post('/categories', data)).data;
export const updateCategoryRequest = async (id, data) => (await apiClient.put(`/categories/${id}`, data)).data;
export const deleteCategoryRequest = async (id) => apiClient.delete(`/categories/${id}`);