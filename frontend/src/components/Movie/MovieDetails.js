import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movieService } from '../../services/movieService';
import { favoriteService } from '../../services/favoriteService';
import MovieRow from './MovieRow';
import Navbar from '../Navbar/Navbar';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovieData();
  }, [id]);

  const loadMovieData = async () => {
    try {
      setLoading(true);
      const [movieData, similarData, favoriteStatus] = await Promise.all([
        movieService.getMovieById(id),
        movieService.getSimilarMovies(id, 10),
        favoriteService.checkFavorite(parseInt(id))
      ]);

      setMovie(movieData);
      setSimilarMovies(similarData);
      setIsFavorite(favoriteStatus);
    } catch (error) {
      console.error('Error loading movie:', error);
      navigate('/home');
    } finally {
      setLoading(false);
    }
  };

  const handleFavorite = async () => {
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
    }
  };

  if (loading) {
    return (
      <div className="movie-details-loading">
        <Navbar />
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const backgroundImage = movie.poster_url || 'https://via.placeholder.com/1920x1080';

  return (
    <div className="movie-details">
      <Navbar />
      <div
        className="movie-details-hero"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.9)), url(${backgroundImage})`
        }}
      >
        <div className="movie-details-content">
          <div className="movie-details-poster">
            <img src={movie.poster_url || 'https://via.placeholder.com/300x450'} alt={movie.title} />
          </div>
          <div className="movie-details-info">
            <h1>{movie.title}</h1>
            <div className="movie-details-meta">
              {movie.rating && (
                <span className="rating">⭐ {movie.rating.toFixed(1)}</span>
              )}
              {movie.year && <span>{movie.year}</span>}
              {movie.genre && (
                <span className="genre">{movie.genre}</span>
              )}
              {movie.director && <span>Director: {movie.director}</span>}
            </div>
            {movie.description && (
              <p className="movie-description">{movie.description}</p>
            )}
            <div className="movie-details-actions">
              <button className="play-button" onClick={() => window.alert('Play functionality coming soon!')}>
                ▶ Play
              </button>
              <button
                className={`favorite-button ${isFavorite ? 'active' : ''}`}
                onClick={handleFavorite}
              >
                {isFavorite ? '❤️ Remove from Favorites' : '🤍 Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {similarMovies.length > 0 && (
        <div className="movie-details-similar">
          <MovieRow title="More Like This" movies={similarMovies} />
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
