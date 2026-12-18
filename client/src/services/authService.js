import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const login = (email, password) => {
  return axios.post(`${API_URL}/auth/login`, { email, password });
};

const register = (name, email, password) => {
  return axios.post(`${API_URL}/auth/register`, { name, email, password });
};

const getMe = (token) => {
  return axios.get(`${API_URL}/auth/me`, {
    headers: { 'x-auth-token': token }
  });
};

const authService = {
  login,
  register,
  getMe
};

export default authService;