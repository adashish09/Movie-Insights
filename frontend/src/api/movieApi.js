import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const movieApi = {
  // Get all movies
  getMovies: () => axios.get(`${API_BASE_URL}/movies`),
  
  // Get movie by ID
  getMovieById: (id) => axios.get(`${API_BASE_URL}/movies/${id}`),
  
  // Add new movie
  addMovie: (movieData) => axios.post(`${API_BASE_URL}/movies`, movieData),
  
  // Update movie
  updateMovie: (id, movieData) => axios.put(`${API_BASE_URL}/movies/${id}`, movieData),
  
  // Delete movie
  deleteMovie: (id) => axios.delete(`${API_BASE_URL}/movies/${id}`),
  
  // Get analytics data
  getAnalytics: () => axios.get(`${API_BASE_URL}/movies/analytics`),
  
  // Get prediction
  getPrediction: (movieData) => axios.post(`${API_BASE_URL}/ml/predict`, movieData)
};

export default movieApi;