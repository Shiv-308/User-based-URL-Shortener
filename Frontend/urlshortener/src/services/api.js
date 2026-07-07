import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true
});

export const urlAPI = {
  createShortUrl: async (url) => {
    const response = await api.post('/url', { url });
    return response.data;
  },
  
  getAllUrls: async () => {
    const response = await api.get('/getall');
    return response.data;
  },
  
  redirectUrl: async (shortID) => {
    const response = await api.get(`/url/${shortID}`);
    return response.data;
  }
};

export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/users/login', { email, password });
    return response.data;
  },
  
  signup: async (name, email, password) => {
    const response = await api.post('/users', { name, email, password });
    return response.data;
  },
  
  logout: async () => {
    const response = await api.get('/users/logout');
    return response.data;
  },
  
  checkAuth: async () => {
    const response = await api.get('/check-auth');
    return response.data;
  }
};

export default api;
