import axiosInstance from '../config/axiosConfig';

export const movieService = {
  // Get all movies with optional filters
  getMovies: async (params = {}) => {
    try {
      const response = await axiosInstance.get('/movies', { params });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch movies');
    }
  },

  // Get movie by ID
  getMovieById: async (movieId) => {
    try {
      const response = await axiosInstance.get(`/movies/${movieId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch movie');
    }
  },

  // Get movies by genre
  getMoviesByGenre: async (genre, limit = 20) => {
    try {
      const response = await axiosInstance.get(`/movies/genre/${genre}`, {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch movies');
    }
  },

  // Get popular movies
  getPopularMovies: async (limit = 20) => {
    try {
      const response = await axiosInstance.get('/movies/popular/list', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch popular movies');
    }
  },

  // Get recent movies
  getRecentMovies: async (limit = 20) => {
    try {
      const response = await axiosInstance.get('/movies/recent/list', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch recent movies');
    }
  },

  // Get trending movies
  getTrendingMovies: async (limit = 20) => {
    try {
      const response = await axiosInstance.get('/movies/trending/list', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch trending movies');
    }
  },

  // Get all genres
  getAllGenres: async () => {
    try {
      const response = await axiosInstance.get('/movies/genres/list');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch genres');
    }
  },

  // Search movies
  searchMovies: async (query) => {
    try {
      const response = await axiosInstance.get('/movies', {
        params: { search: query }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to search movies');
    }
  },

  // Get recommendations
  getRecommendations: async (limit = 20) => {
    try {
      const response = await axiosInstance.get('/recommendations', {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch recommendations');
    }
  },

  // Get similar movies
  getSimilarMovies: async (movieId, limit = 10) => {
    try {
      const response = await axiosInstance.get(`/recommendations/similar/${movieId}`, {
        params: { limit }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch similar movies');
    }
  },
};
