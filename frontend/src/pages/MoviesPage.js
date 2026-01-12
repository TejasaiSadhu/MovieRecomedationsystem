import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import MovieCard from '../components/Movie/MovieCard';
import { movieService } from '../services/movieService';
import './Pages.css';

const MoviesPage = () => {
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovies = async () => {
      try {
        setLoading(true);
        const [trendingData, popularData] = await Promise.all([
          movieService.getTrendingMovies(30).catch(() => []),
          movieService.getPopularMovies(30).catch(() => []),
        ]);
        setTrending(trendingData);
        setPopular(popularData);
      } finally {
        setLoading(false);
      }
    };
    loadMovies();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <Navbar />
        <div className="page-loading">
          <div className="loading-spinner" />
          <p>Loading movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>Movies</h1>
          <p>Browse trending and popular movies</p>
        </div>

        {trending.length > 0 && (
          <section className="page-section">
            <div className="section-title">
              <h2>Trending</h2>
            </div>
            <div className="cards-grid">
              {trending.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}

        {popular.length > 0 && (
          <section className="page-section">
            <div className="section-title">
              <h2>Popular</h2>
            </div>
            <div className="cards-grid">
              {popular.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default MoviesPage;
