import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { favoriteService } from '../../services/favoriteService';
import './MovieCard.css';

const MovieCard = ({ movie, isLarge = false }) => {
  const navigate = useNavigate();
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    checkFavoriteStatus();
  }, [movie.id]);

  const checkFavoriteStatus = async () => {
    try {
      const status = await favoriteService.checkFavorite(movie.id);
      setIsFavorite(status);
    } catch (error) {
      console.error('Error checking favorite status:', error);
    }
  };

  const handleFavorite = async (e) => {
    e.stopPropagation();
    setLoading(true);
    try {
      if (isFavorite) {
        await favoriteService.removeFavorite(movie.id);
        setIsFavorite(false);
      } else {
        await favoriteService.addFavorite(movie.id);
        setIsFavorite(true);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  const posterUrl = movie.poster_url || 'https://via.placeholder.com/300x450?text=No+Poster';
  const rating = movie.rating ? movie.rating.toFixed(1) : 'N/A';

  return (
    <div 
      className={`movie-card ${isLarge ? 'movie-card-large' : ''}`}
      onClick={handleClick}
    >
      <div className="movie-card-poster">
        <img 
          src={posterUrl} 
          alt={movie.title}
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster';
          }}
        />
        <div className="movie-card-overlay">
          <button
            className={`favorite-btn ${isFavorite ? 'active' : ''}`}
            onClick={handleFavorite}
            disabled={loading}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? '❤️' : '🤍'}
          </button>
          <div className="movie-card-info">
            <h3>{movie.title}</h3>
            <div className="movie-card-meta">
              <span className="rating">⭐ {rating}</span>
              {movie.year && <span className="year">{movie.year}</span>}
            </div>
            {movie.genre && (
              <p className="genre">{movie.genre.split(',')[0]}</p>
            )}
          </div>
        </div>
      </div>
      {!isLarge && (
        <div className="movie-card-title">
          <h4>{movie.title}</h4>
        </div>
      )}
    </div>
  );
};

export default MovieCard;
