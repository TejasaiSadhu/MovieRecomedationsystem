/**
 * Utility to test backend connection
 */
import axios from 'axios';

export const testBackendConnection = async () => {
  const baseURL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000';
  
  try {
    // Test health endpoint (no auth required)
    const response = await axios.get(`${baseURL}/health`, {
      timeout: 5000
    });
    
    if (response.data.status === 'healthy') {
      return { success: true, message: 'Backend is running and healthy' };
    }
    
    return { success: false, message: 'Backend responded but status is not healthy' };
  } catch (error) {
    if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK') {
      return { 
        success: false, 
        message: 'Cannot connect to backend. Please ensure the server is running on http://localhost:8000' 
      };
    }
    
    if (error.code === 'ECONNABORTED') {
      return { 
        success: false, 
        message: 'Connection timeout. Backend may be slow to respond.' 
      };
    }
    
    return { 
      success: false, 
      message: `Connection error: ${error.message}` 
    };
  }
};

export const checkBackendStatus = async () => {
  const result = await testBackendConnection();
  if (!result.success) {
    console.warn('Backend connection test failed:', result.message);
  }
  return result;
};
