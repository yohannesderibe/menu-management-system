import axios, { 
  type AxiosInstance,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
  type AxiosError
} from 'axios';

const API_BASE_URL = 'https://localhost:7248/api'; 

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  // Remove default Content-Type to avoid conflicts with FormData
  headers: {
    'Accept': 'application/json'
  },
  timeout: 10000,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('authToken');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;

    // Set Content-Type for JSON requests only:
    if (config.data && !(config.data instanceof FormData)) {
      config.headers['Content-Type'] = 'application/json';
    } else {
      // Let browser set the Content-Type for FormData (multipart)
      delete config.headers['Content-Type'];
    }
  }
  return config;
});

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      const backendError = error.response.data as {
        message?: string;
        errors?: Record<string, string[]>;
      };
      console.error('Backend error:', backendError);
    }
    return Promise.reject(error);
  }
);

export default api;
