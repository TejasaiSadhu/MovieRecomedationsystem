import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import MovieCard from '../components/Movie/MovieCard';
import { favoriteService } from '../services/favoriteService';
import './Pages.css';

const MyListPage = () => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        setLoading(true);
        const data = await favoriteService.getFavoriteMovies().catch(() => []);
        setFavorites(data || []);
      } finally {
        setLoading(false);
      }
    };
    loadFavorites();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <Navbar />
        <div className="page-loading">
          <div className="loading-spinner" />
          <p>Loading your list...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>My List</h1>
          <p>Your saved favorites</p>
        </div>

        {favorites.length > 0 ? (
          <section className="page-section">
            <div className="section-title">
              <h2>Favorites</h2>
            </div>
            <div className="cards-grid">
              {favorites.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">❤️</div>
            <h2>No favorites yet</h2>
            <p>Add movies to your list to see them here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyListPage;
