import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Server responded with error
      return Promise.reject(error.response.data);
    } else if (error.request) {
      // No response received
      return Promise.reject({
        success: false,
        message: 'Unable to reach the server. Please try again.',
      });
    } else {
      return Promise.reject({
        success: false,
        message: 'Something went wrong. Please try again.',
      });
    }
  }
);

export const submitContact = (data) => api.post('/contact', data);
export const getServices = () => api.get('/services');
export const getHealth = () => api.get('/health');

export default api;
