import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

// Create separate instances for different base URLs
export const jsonPlaceholderAPI: AxiosInstance = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const dummyJSONAPI: AxiosInstance = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const coinGeckoAPI: AxiosInstance = axios.create({
  baseURL: 'https://api.coingecko.com/api/v3',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const weatherAPI: AxiosInstance = axios.create({
  baseURL: 'https://api.open-meteo.com/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - attach auth token
const requestInterceptor = (config: InternalAxiosRequestConfig) => {
  // Don't add token to login requests
  if (config.url?.includes('/auth/login')) {
    return config;
  }
  
  const token = localStorage.getItem('auth_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

// Response interceptor - handle errors globally
const responseErrorInterceptor = (error: AxiosError) => {
  if (error.response) {
    // Handle specific status codes
    switch (error.response.status) {
      case 401:
        // Unauthorized - clear token and redirect to login
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        window.location.href = '/login';
        break;
      case 403:
        console.error('Access forbidden');
        break;
      case 404:
        console.error('Resource not found');
        break;
      case 500:
        console.error('Server error');
        break;
      default:
        console.error('API Error:', error.response.status);
    }
  } else if (error.request) {
    console.error('No response received from server');
  } else {
    console.error('Error setting up request:', error.message);
  }
  return Promise.reject(error);
};

// Apply interceptors to all instances
[jsonPlaceholderAPI, dummyJSONAPI, coinGeckoAPI, weatherAPI].forEach((instance) => {
  instance.interceptors.request.use(requestInterceptor, (error) => Promise.reject(error));
  instance.interceptors.response.use((response) => response, responseErrorInterceptor);
});

export default jsonPlaceholderAPI;
