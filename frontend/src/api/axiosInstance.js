import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:5000/api',
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const original = error.config;

    if (error.response?.status === 401 && !original._retry) {
      original._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');

        const { data } = await axios.post(
          'http://localhost:5000/api/auth/refresh-token',
          { refreshToken }
        );

        const newToken = data.data.accessToken;
        localStorage.setItem('accessToken', newToken);

        original.headers.Authorization = `Bearer ${newToken}`;
        return axiosInstance(original);
      } catch {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('authUser');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);




export default axiosInstance;
