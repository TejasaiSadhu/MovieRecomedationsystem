import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (authService.isAuthenticated()) {
      navigate('/home');
    }
  }, [navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const response = await authService.login(
        formData.email,
        formData.password
      );

      if (response && response.access_token) {
        setSuccess('Login successful! Redirecting...');
        // Redirect immediately after successful login
        setTimeout(() => {
          navigate('/home', { replace: true });
        }, 300);
      } else {
        setError(response?.message || 'Login failed');
      }
    } catch (err) {
      // Handle timeout and network errors
      if (err.message.includes('timeout') || err.message.includes('ECONNABORTED')) {
        setError('Request timeout. Please check if the backend server is running on http://localhost:8000 and try again.');
      } else if (err.message.includes('Network Error') || err.message.includes('ERR_NETWORK')) {
        setError('Cannot connect to server. Please ensure the backend is running on http://localhost:8000');
      } else {
        setError(err.message || 'Login failed. Please check your credentials.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Sign in to your account</p>
        </div>

        {/* ❌ Error message */}
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* ✅ Success message */}
        {success && (
          <div
            style={{
              backgroundColor: '#e6f9ed',
              color: '#1e7e34',
              padding: '10px',
              borderRadius: '6px',
              marginBottom: '15px',
              textAlign: 'center',
            }}
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/register" className="auth-link">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
