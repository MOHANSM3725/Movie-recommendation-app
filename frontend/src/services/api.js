import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

const API = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data) => API.post('/auth/register', data),
  login: (data) => API.post('/auth/login', data),
  getMe: () => API.get('/auth/me'),
  updateDetails: (data) => API.put('/auth/updatedetails', data),
  updatePassword: (data) => API.put('/auth/updatepassword', data),
};

// Film APIs
export const filmAPI = {
  getAllFilms: (params) => API.get('/films', { params }),
  getFilm: (id) => API.get(`/films/${id}`),
  createFilm: (data) => API.post('/films', data),
  updateFilm: (id, data) => API.put(`/films/${id}`, data),
  deleteFilm: (id) => API.delete(`/films/${id}`),
  getFilmsByGenre: (genre) => API.get(`/films/genre/${genre}`),
};

// Review APIs
export const reviewAPI = {
  getAllReviews: () => API.get('/reviews'),
  getReview: (id) => API.get(`/reviews/${id}`),
  getFilmReviews: (filmId) => API.get(`/films/${filmId}/reviews`),
  createReview: (filmId, data) => API.post(`/films/${filmId}/reviews`, data),
  updateReview: (id, data) => API.put(`/reviews/${id}`, data),
  deleteReview: (id) => API.delete(`/reviews/${id}`),
  getMyReviews: () => API.get('/reviews/me'),
  getUserReviews: (userId) => API.get(`/reviews/user/${userId}`),
};

export default API;
