import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL + '/api',
});

export const submitReview = (payload) => api.post('/reviews', payload);
export const fetchReviews = () => api.get('/reviews');
export const fetchReviewById = (id) => api.get(`/reviews/${id}`);

export default api;