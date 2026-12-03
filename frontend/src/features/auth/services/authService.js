import apiClient from '../../../shared/services/apiClient';

export const loginRequest = async (email, password) =>
  (await apiClient.post('/auth/login', { email, password })).data;

export const registerRequest = async (datos) =>
  (await apiClient.post('/auth/register', datos)).data;

export const getMe = async () => (await apiClient.get('/users/me')).data;

export const updateMe = async (datos) =>
  (await apiClient.put('/users/me', datos)).data;