import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import MovieCard from '../components/Movie/MovieCard';
import { movieService } from '../services/movieService';
import './Pages.css';

const TvShowsPage = () => {
  const [trending, setTrending] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadShows = async () => {
      try {
        setLoading(true);
        // Reusing trending movies as placeholder TV content
        const trendingData = await movieService.getTrendingMovies(30).catch(() => []);
        setTrending(trendingData);
      } finally {
        setLoading(false);
      }
    };
    loadShows();
  }, []);

  if (loading) {
    return (
      <div className="page">
        <Navbar />
        <div className="page-loading">
          <div className="loading-spinner" />
          <p>Loading shows...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <Navbar />
      <div className="page-content">
        <div className="page-header">
          <h1>TV Shows</h1>
          <p>Curated picks for you</p>
        </div>

        {trending.length > 0 ? (
          <section className="page-section">
            <div className="section-title">
              <h2>Trending Now</h2>
            </div>
            <div className="cards-grid">
              {trending.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          </section>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">📺</div>
            <h2>TV content coming soon</h2>
            <p>In the meantime, browse trending titles.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TvShowsPage;
