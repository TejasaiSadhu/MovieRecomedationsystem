import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Hero.css';

const Hero = ({ movie }) => {
  const navigate = useNavigate();

  if (!movie) {
    return null;
  }

  const backgroundImage = movie.poster_url || 'https://via.placeholder.com/1920x1080';

  const handlePlay = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div 
      className="hero"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7)), url(${backgroundImage})`
      }}
    >
      <div className="hero-content">
        <h1 className="hero-title">{movie.title}</h1>
        <div className="hero-meta">
          {movie.rating && (
            <span className="hero-rating">⭐ {movie.rating.toFixed(1)}</span>
          )}
          {movie.year && <span className="hero-year">{movie.year}</span>}
          {movie.genre && (
            <span className="hero-genre">{movie.genre.split(',')[0]}</span>
          )}
        </div>
        {movie.description && (
          <p className="hero-description">
            {movie.description.length > 200 
              ? `${movie.description.substring(0, 200)}...` 
              : movie.description}
          </p>
        )}
        <div className="hero-buttons">
          <button className="hero-button play-button" onClick={handlePlay}>
            ▶ Play
          </button>
          <button className="hero-button info-button" onClick={handlePlay}>
            ℹ️ More Info
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
