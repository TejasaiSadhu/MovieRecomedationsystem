import axiosInstance from '../config/axiosConfig';

export const authService = {
  // Login API
  login: async (email, password) => {
    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password,
      });
      
      // FastAPI returns: {access_token, token_type, user}
      const { access_token, user } = response.data;
      
      // Store token and user data
      if (access_token) {
        localStorage.setItem('token', access_token);
        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
        }
      }
      
      return {
        success: true,
        message: 'Login successful',
        access_token,
        user,
      };
    } catch (error) {
      // Handle timeout errors
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        throw new Error('Request timeout. Please check if the backend server is running on http://localhost:8000 and try again.');
      }
      
      // Handle network errors
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
        throw new Error('Cannot connect to server. Please ensure the backend is running on http://localhost:8000');
      }
      
      // FastAPI returns errors in format: {detail: "error message"}
      const errorData = error.response?.data;
      if (errorData) {
        const errorMessage = errorData.detail || errorData.message || 'Login failed';
        const authError = new Error(errorMessage);
        authError.response = errorData;
        throw authError;
      }
      
      // Default error message
      throw new Error(error.message || 'Login failed. Please try again.');
    }
  },

  // Register API
  register: async (userData) => {
    try {
      // Convert 'name' to 'full_name' for FastAPI backend
      const registerData = {
        full_name: userData.name || userData.full_name,
        email: userData.email,
        password: userData.password,
      };
      
      const response = await axiosInstance.post('/auth/register', registerData);
      
      // FastAPI returns: {access_token, token_type, user}
      const { access_token, user } = response.data;
      
      // Store token and user data if registration returns token
      if (access_token) {
        localStorage.setItem('token', access_token);
        if (user) {
          localStorage.setItem('user', JSON.stringify(user));
        }
      }
      
      return {
        success: true,
        message: 'Registration successful',
        access_token,
        user,
      };
    } catch (error) {
      // Handle timeout errors
      if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
        throw new Error('Request timeout. Please check if the backend server is running on http://localhost:8000 and try again.');
      }
      
      // Handle network errors
      if (error.code === 'ERR_NETWORK' || error.message === 'Network Error' || !error.response) {
        throw new Error('Cannot connect to server. Please ensure the backend is running on http://localhost:8000');
      }
      
      // FastAPI returns errors in format: {detail: "error message"}
      const errorData = error.response?.data;
      if (errorData) {
        const errorMessage = errorData.detail || errorData.message || 'Registration failed';
        const authError = new Error(errorMessage);
        authError.response = errorData;
        throw authError;
      }
      
      // Default error message
      throw new Error(error.message || 'Registration failed. Please try again.');
    }
  },

  // Get current user (optional - for protected routes)
  getCurrentUser: async () => {
    try {
      const response = await axiosInstance.get('/auth/me');
      return response.data;
    } catch (error) {
      // If unauthorized, clear token
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
      throw error;
    }
  },

  // Logout (clear local storage)
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  },

  // Get stored user data
  getStoredUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },
};

