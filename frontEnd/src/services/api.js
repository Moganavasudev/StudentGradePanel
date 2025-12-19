import axios from 'axios';

const API_URL = '/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.status, error.response?.data);
    return Promise.reject(error);
  }
);

export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },
  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  }
};

export const gradeService = {
  submitGrade: async (gradeData) => {
    const response = await api.post('/grades', gradeData);
    return response.data;
  },
  updateGrade: async (id, gradeData) => {
    const response = await api.put(`/grades/${id}`, gradeData);
    return response.data;
  },
  getStudentGrades: async (studentId, semester) => {
    let url = studentId ? `/grades/student/${studentId}` : '/grades/student';
    if (semester) url += `?semester=${semester}`;
    const response = await api.get(url);
    return response.data;
  },
  getAllGrades: async () => {
    const response = await api.get('/grades');
    return response.data;
  }
};