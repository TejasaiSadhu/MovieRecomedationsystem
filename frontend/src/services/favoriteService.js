import axiosInstance from '../config/axiosConfig';

export const favoriteService = {
  // Get all favorites
  getFavorites: async () => {
    try {
      const response = await axiosInstance.get('/favorites');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch favorites');
    }
  },

  // Get favorite movies
  getFavoriteMovies: async () => {
    try {
      const response = await axiosInstance.get('/favorites/movies');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to fetch favorite movies');
    }
  },

  // Add to favorites
  addFavorite: async (movieId) => {
    try {
      const response = await axiosInstance.post(`/favorites/${movieId}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to add to favorites');
    }
  },

  // Remove from favorites
  removeFavorite: async (movieId) => {
    try {
      await axiosInstance.delete(`/favorites/${movieId}`);
      return true;
    } catch (error) {
      throw new Error(error.response?.data?.detail || 'Failed to remove from favorites');
    }
  },

  // Check if movie is favorite
  checkFavorite: async (movieId) => {
    try {
      const response = await axiosInstance.get(`/favorites/${movieId}/check`);
      return response.data.is_favorite;
    } catch (error) {
      return false;
    }
  },
};
