import axiosInstance from '../../../api/axiosInstance';

export const registerApi = (body) =>
  axiosInstance.post('/auth/register', body).then((r) => r.data);

export const loginApi = (body) =>
  axiosInstance.post('/auth/login', body).then((r) => r.data);

export const refreshTokenApi = (refreshToken) =>
  axiosInstance.post('/auth/refresh-token', { refreshToken }).then((r) => r.data);

export const logoutApi = () =>
  axiosInstance.post('/auth/logout').then((r) => r.data);