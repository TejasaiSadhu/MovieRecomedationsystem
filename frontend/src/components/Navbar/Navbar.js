import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { authService } from '../../services/authService';
import { movieService } from '../../services/movieService';
import './Navbar.css';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const storedUser = authService.getStoredUser();
    setUser(storedUser);
  }, []);

  useEffect(() => {
    if (searchQuery.length > 2) {
      handleSearch(searchQuery);
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  const handleSearch = async (query) => {
    try {
      const results = await movieService.searchMovies(query);
      setSearchResults(results.slice(0, 5)); // Show top 5 results
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    }
  };

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const handleMovieClick = (movieId) => {
    setSearchQuery('');
    setShowSearch(false);
    setSearchResults([]);
    navigate(`/movie/${movieId}`);
  };

  const isHomePage = location.pathname === '/home' || location.pathname === '/dashboard';

  return (
    <nav className={`navbar ${isHomePage ? 'navbar-transparent' : 'navbar-solid'}`}>
      <div className="navbar-content">
        <div className="navbar-left">
          <h1 className="navbar-logo" onClick={() => navigate('/home')}>
            MovieFlix
          </h1>
          <div className="navbar-links">
            <span onClick={() => navigate('/home')} className="nav-link">Home</span>
            <span onClick={() => navigate('/movies')} className="nav-link">Movies</span>
            <span onClick={() => navigate('/tv')} className="nav-link">TV Shows</span>
            <span onClick={() => navigate('/my-list')} className="nav-link">My List</span>
          </div>
        </div>

        <div className="navbar-right">
          <div className="search-container">
            {showSearch && (
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search movies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                  autoFocus
                />
                {searchResults.length > 0 && (
                  <div className="search-results">
                    {searchResults.map((movie) => (
                      <div
                        key={movie.id}
                        className="search-result-item"
                        onClick={() => handleMovieClick(movie.id)}
                      >
                        <img
                          src={movie.poster_url || 'https://via.placeholder.com/50x75'}
                          alt={movie.title}
                          className="search-result-poster"
                        />
                        <div className="search-result-info">
                          <h4>{movie.title}</h4>
                          {movie.year && <span>{movie.year}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            <button
              className="search-button"
              onClick={() => {
                setShowSearch(!showSearch);
                if (showSearch) {
                  setSearchQuery('');
                  setSearchResults([]);
                }
              }}
            >
              🔍
            </button>
          </div>

          <div className="user-menu">
            <button
              className="user-button"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              {user?.full_name?.charAt(0).toUpperCase() || 'U'}
            </button>
            {showDropdown && (
              <div className="user-dropdown">
                <div className="user-info">
                  <p><strong>{user?.full_name || 'User'}</strong></p>
                  <p className="user-email">{user?.email}</p>
                </div>
                <div className="dropdown-divider"></div>
                <button onClick={() => navigate('/dashboard')} className="dropdown-item">
                  Dashboard
                </button>
                <button onClick={handleLogout} className="dropdown-item">
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
