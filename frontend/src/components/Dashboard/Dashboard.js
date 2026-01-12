import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { favoriteService } from '../../services/favoriteService';
import { movieService } from '../../services/movieService';
import MovieCard from '../Movie/MovieCard';
import Navbar from '../Navbar/Navbar';
import './Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [stats, setStats] = useState({
    totalFavorites: 0,
    totalMovies: 0,
    favoriteGenres: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is authenticated
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    loadDashboardData();
  }, [navigate]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);

      // Get user data
      const storedUser = authService.getStoredUser();
      if (storedUser) {
        setUser(storedUser);
      } else {
        try {
          const userData = await authService.getCurrentUser();
          setUser(userData);
        } catch (error) {
          console.error('Error fetching user:', error);
        }
      }

      // Load favorites, recommendations, and stats in parallel
      const [favoritesData, recommendationsData] = await Promise.allSettled([
        favoriteService.getFavoriteMovies().catch(err => {
          console.error('Favorites error:', err);
          return [];
        }),
        movieService.getRecommendations(10).catch(err => {
          console.error('Recommendations error:', err);
          return [];
        })
      ]);

      const favoritesList = favoritesData.status === 'fulfilled' ? favoritesData.value : [];
      const recommendationsList = recommendationsData.status === 'fulfilled' ? recommendationsData.value : [];

      setFavorites(favoritesList);
      setRecommendations(recommendationsList);

      // Calculate stats
      const favoriteGenres = {};
      favoritesList.forEach(movie => {
        if (movie.genre) {
          const genres = movie.genre.split(',').map(g => g.trim());
          genres.forEach(genre => {
            favoriteGenres[genre] = (favoriteGenres[genre] || 0) + 1;
          });
        }
      });

      const topGenres = Object.entries(favoriteGenres)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([genre]) => genre);

      setStats({
        totalFavorites: favoritesList.length,
        totalMovies: 0, // Could be fetched from API if available
        favoriteGenres: topGenres
      });

    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="dashboard-container">
        <Navbar />
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <Navbar />
      
      <div className="dashboard-content">
        {/* Welcome Section */}
        <div className="dashboard-welcome">
          <h1>Welcome back, {user?.full_name || user?.email || 'User'}!</h1>
          <p>Here's what's happening with your account</p>
        </div>

        {/* Stats Cards */}
        <div className="dashboard-stats">
          <div className="stat-card">
            <div className="stat-icon">❤️</div>
            <div className="stat-info">
              <h3>{stats.totalFavorites}</h3>
              <p>Favorite Movies</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🎬</div>
            <div className="stat-info">
              <h3>{recommendations.length}</h3>
              <p>Recommendations</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-info">
              <h3>{stats.favoriteGenres.length}</h3>
              <p>Top Genres</p>
            </div>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="dashboard-section">
          <div className="profile-card">
            <h2>Profile Information</h2>
            <div className="profile-details">
              <div className="profile-item">
                <span className="profile-label">Full Name:</span>
                <span className="profile-value">{user?.full_name || 'N/A'}</span>
              </div>
              <div className="profile-item">
                <span className="profile-label">Email:</span>
                <span className="profile-value">{user?.email || 'N/A'}</span>
              </div>
              {user?.created_at && (
                <div className="profile-item">
                  <span className="profile-label">Member Since:</span>
                  <span className="profile-value">
                    {new Date(user.created_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
              )}
              {stats.favoriteGenres.length > 0 && (
                <div className="profile-item">
                  <span className="profile-label">Favorite Genres:</span>
                  <div className="genre-tags">
                    {stats.favoriteGenres.map((genre, index) => (
                      <span key={index} className="genre-tag">{genre}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <div className="profile-actions">
              <button onClick={() => navigate('/home')} className="action-button primary">
                Browse Movies
              </button>
              <button onClick={handleLogout} className="action-button secondary">
                Sign Out
              </button>
            </div>
          </div>
        </div>

        {/* My Favorites Section */}
        {favorites.length > 0 && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>My Favorites</h2>
              <button onClick={() => navigate('/home')} className="view-all-button">
                View All
              </button>
            </div>
            <div className="movies-grid">
              {favorites.slice(0, 6).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {/* Recommendations Section */}
        {recommendations.length > 0 && (
          <div className="dashboard-section">
            <div className="section-header">
              <h2>Recommended for You</h2>
              <button onClick={() => navigate('/home')} className="view-all-button">
                View All
              </button>
            </div>
            <div className="movies-grid">
              {recommendations.slice(0, 6).map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <button onClick={() => navigate('/home')} className="quick-action-card">
              <div className="action-icon">🎬</div>
              <h3>Browse Movies</h3>
              <p>Discover new movies</p>
            </button>
            <button onClick={() => navigate('/home')} className="quick-action-card">
              <div className="action-icon">🔍</div>
              <h3>Search</h3>
              <p>Find your favorite movies</p>
            </button>
            <button onClick={() => navigate('/home')} className="quick-action-card">
              <div className="action-icon">⭐</div>
              <h3>Trending</h3>
              <p>See what's popular</p>
            </button>
            <button onClick={() => navigate('/home')} className="quick-action-card">
              <div className="action-icon">🎯</div>
              <h3>Recommendations</h3>
              <p>Get personalized picks</p>
            </button>
          </div>
        </div>

        {/* Empty State for New Users */}
        {favorites.length === 0 && recommendations.length === 0 && (
          <div className="dashboard-section">
            <div className="empty-state">
              <div className="empty-icon">🎬</div>
              <h2>Start Your Movie Journey</h2>
              <p>Add movies to your favorites to get personalized recommendations</p>
              <button onClick={() => navigate('/home')} className="action-button primary">
                Browse Movies
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
