from sqlalchemy.orm import Session
from typing import List
from models.movie import Movie
from models.favorite import Favorite
from services.favorite_service import FavoriteService

class RecommendationService:
    @staticmethod
    def get_recommendations(db: Session, user_id: int, limit: int = 20) -> List[Movie]:
        """Get movie recommendations for a user based on their favorites"""
        # Get user's favorite movies
        favorite_movies = FavoriteService.get_user_favorite_movies(db, user_id)
        
        if not favorite_movies:
            # If no favorites, return popular movies
            return db.query(Movie).filter(
                Movie.rating.isnot(None)
            ).order_by(Movie.rating.desc()).limit(limit).all()
        
        # Get genres from favorite movies
        favorite_genres = {}
        for movie in favorite_movies:
            if movie.genre:
                genres = [g.strip() for g in movie.genre.split(',')]
                for genre in genres:
                    favorite_genres[genre] = favorite_genres.get(genre, 0) + 1
        
        # Get movies in similar genres (excluding already favorited)
        favorite_movie_ids = [m.id for m in favorite_movies]
        
        # Build query for recommendations
        recommendations = []
        seen_ids = set(favorite_movie_ids)
        
        # Sort genres by frequency
        sorted_genres = sorted(favorite_genres.items(), key=lambda x: x[1], reverse=True)
        top_genres_count = min(3, len(sorted_genres))
        
        for genre, _ in sorted_genres[:top_genres_count]:  # Top 3 genres
            query = db.query(Movie).filter(Movie.genre.ilike(f"%{genre}%"))
            if favorite_movie_ids:
                query = query.filter(~Movie.id.in_(favorite_movie_ids))
            movies = query.order_by(Movie.rating.desc().nulls_last()).limit(limit // top_genres_count + 1).all()
            
            for movie in movies:
                if movie.id not in seen_ids:
                    recommendations.append(movie)
                    seen_ids.add(movie.id)
                    if len(recommendations) >= limit:
                        break
            
            if len(recommendations) >= limit:
                break
        
        # If we don't have enough recommendations, add popular movies
        if len(recommendations) < limit:
            remaining = limit - len(recommendations)
            popular = db.query(Movie).filter(
                Movie.rating.isnot(None),
                ~Movie.id.in_(list(seen_ids))
            ).order_by(Movie.rating.desc()).limit(remaining).all()
            recommendations.extend(popular)
        
        return recommendations[:limit]
    
    @staticmethod
    def get_similar_movies(db: Session, movie_id: int, limit: int = 10) -> List[Movie]:
        """Get movies similar to a given movie"""
        movie = db.query(Movie).filter(Movie.id == movie_id).first()
        if not movie:
            return []
        
        # Find movies with same genre
        similar = db.query(Movie).filter(
            Movie.genre.ilike(f"%{movie.genre}%") if movie.genre else True,
            Movie.id != movie_id
        ).order_by(Movie.rating.desc().nulls_last()).limit(limit).all()
        
        return similar
