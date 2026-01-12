import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../services/authService';
import { movieService } from '../../services/movieService';
import { favoriteService } from '../../services/favoriteService';
import { checkBackendStatus } from '../../utils/connectionTest';
import Hero from './Hero';
import MovieRow from '../Movie/MovieRow';
import Navbar from '../Navbar/Navbar';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [featuredMovie, setFeaturedMovie] = useState(null);
  const [trending, setTrending] = useState([]);
  const [popular, setPopular] = useState([]);
  const [recent, setRecent] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [genreMovies, setGenreMovies] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check authentication
    if (!authService.isAuthenticated()) {
      navigate('/login');
      return;
    }

    // Load data - connection test happens in loadAllData if needed
    loadAllData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate]);

  const loadAllData = async () => {
    try {
      setLoading(true);

      // First, load essential data (trending for hero)
      try {
        const trendingData = await movieService.getTrendingMovies(20);
        setTrending(trendingData);
        if (trendingData.length > 0) {
          setFeaturedMovie(trendingData[0]);
        }
      } catch (error) {
        console.error('Error loading trending movies:', error);
      }

      // Load other data in parallel with error handling
      const dataPromises = [
        movieService.getPopularMovies(20).catch(err => { console.error('Popular movies error:', err); return []; }),
        movieService.getRecentMovies(20).catch(err => { console.error('Recent movies error:', err); return []; }),
        movieService.getRecommendations(20).catch(err => { console.error('Recommendations error:', err); return []; }),
        favoriteService.getFavoriteMovies().catch(err => { console.error('Favorites error:', err); return []; }),
        movieService.getAllGenres().catch(err => { console.error('Genres error:', err); return []; })
      ];

      const [popularData, recentData, recommendationsData, favoritesData, genresData] = 
        await Promise.all(dataPromises);

      setPopular(popularData);
      setRecent(recentData);
      setRecommendations(recommendationsData);
      setFavorites(favoritesData);

      // Load movies for each genre (with individual error handling)
      if (genresData.length > 0) {
        const genrePromises = genresData.slice(0, 5).map(async (genre) => {
          try {
            const movies = await movieService.getMoviesByGenre(genre, 15);
            return { genre, movies };
          } catch (error) {
            console.error(`Error loading genre ${genre}:`, error);
            return { genre, movies: [] };
          }
        });

        const genreResults = await Promise.allSettled(genrePromises);
        const genreMap = {};
        genreResults.forEach((result) => {
          if (result.status === 'fulfilled' && result.value.movies.length > 0) {
            genreMap[result.value.genre] = result.value.movies;
          }
        });
        setGenreMovies(genreMap);
      }

    } catch (error) {
      console.error('Error loading data:', error);
      // Show user-friendly error message
      alert('Failed to load movies. Please check if the backend server is running on http://localhost:8000');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner"></div>
        <p>Loading amazing content...</p>
      </div>
    );
  }

  return (
    <div className="home">
      <Navbar />
      {featuredMovie && <Hero movie={featuredMovie} />}
      
      <div className="home-content">
        {favorites.length > 0 && (
          <MovieRow title="My Favorites" movies={favorites} />
        )}
        
        {recommendations.length > 0 && (
          <MovieRow title="Recommended for You" movies={recommendations} />
        )}
        
        {trending.length > 0 && (
          <MovieRow title="Trending Now" movies={trending} />
        )}
        
        {popular.length > 0 && (
          <MovieRow title="Popular on MovieFlix" movies={popular} />
        )}
        
        {recent.length > 0 && (
          <MovieRow title="Recently Added" movies={recent} />
        )}

        {Object.entries(genreMovies).map(([genre, movies]) => (
          <MovieRow key={genre} title={genre} movies={movies} />
        ))}
      </div>
    </div>
  );
};

export default Home;
