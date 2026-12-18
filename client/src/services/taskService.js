import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const getTasks = (token) => {
  return axios.get(`${API_URL}/tasks`, {
    headers: { 'x-auth-token': token }
  });
};

const getTask = (id, token) => {
  return axios.get(`${API_URL}/tasks/${id}`, {
    headers: { 'x-auth-token': token }
  });
};

const createTask = (task, token) => {
  return axios.post(`${API_URL}/tasks`, task, {
    headers: { 'x-auth-token': token }
  });
};

const updateTask = (id, task, token) => {
  return axios.put(`${API_URL}/tasks/${id}`, task, {
    headers: { 'x-auth-token': token }
  });
};

const deleteTask = (id, token) => {
  return axios.delete(`${API_URL}/tasks/${id}`, {
    headers: { 'x-auth-token': token }
  });
};

const taskService = {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask
};

export default taskService;