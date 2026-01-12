from sqlalchemy.orm import Session
from sqlalchemy import or_, func
from typing import List, Optional
from models.movie import Movie
from schemas.movie import MovieCreate, MovieUpdate

class MovieService:
    @staticmethod
    def get_movies(
        db: Session,
        skip: int = 0,
        limit: int = 100,
        genre: Optional[str] = None,
        search: Optional[str] = None,
        year: Optional[int] = None
    ) -> List[Movie]:
        """Get movies with optional filtering"""
        query = db.query(Movie)
        
        if genre:
            query = query.filter(Movie.genre.ilike(f"%{genre}%"))
        
        if search:
            query = query.filter(
                or_(
                    Movie.title.ilike(f"%{search}%"),
                    Movie.description.ilike(f"%{search}%"),
                    Movie.director.ilike(f"%{search}%")
                )
            )
        
        if year:
            query = query.filter(Movie.year == year)
        
        return query.order_by(Movie.rating.desc().nulls_last(), Movie.created_at.desc()).offset(skip).limit(limit).all()
    
    @staticmethod
    def get_movie_by_id(db: Session, movie_id: int) -> Optional[Movie]:
        """Get a movie by ID"""
        return db.query(Movie).filter(Movie.id == movie_id).first()
    
    @staticmethod
    def get_movies_by_genre(db: Session, genre: str, limit: int = 20) -> List[Movie]:
        """Get movies by genre"""
        return db.query(Movie).filter(
            Movie.genre.ilike(f"%{genre}%")
        ).order_by(Movie.rating.desc().nulls_last()).limit(limit).all()
    
    @staticmethod
    def get_popular_movies(db: Session, limit: int = 20) -> List[Movie]:
        """Get popular movies (high rating)"""
        return db.query(Movie).filter(
            Movie.rating.isnot(None)
        ).order_by(Movie.rating.desc()).limit(limit).all()
    
    @staticmethod
    def get_recent_movies(db: Session, limit: int = 20) -> List[Movie]:
        """Get recently added movies"""
        return db.query(Movie).order_by(Movie.created_at.desc()).limit(limit).all()
    
    @staticmethod
    def get_trending_movies(db: Session, limit: int = 20) -> List[Movie]:
        """Get trending movies (combination of rating and recency)"""
        return db.query(Movie).filter(
            Movie.rating.isnot(None)
        ).order_by(
            (Movie.rating * 0.7 + func.extract('epoch', Movie.created_at) / 1000000 * 0.3).desc()
        ).limit(limit).all()
    
    @staticmethod
    def get_all_genres(db: Session) -> List[str]:
        """Get all unique genres"""
        genres = db.query(Movie.genre).filter(Movie.genre.isnot(None)).distinct().all()
        return [g[0] for g in genres if g[0]]
    
    @staticmethod
    def create_movie(db: Session, movie_data: MovieCreate) -> Movie:
        """Create a new movie"""
        movie = Movie(**movie_data.model_dump())
        db.add(movie)
        db.commit()
        db.refresh(movie)
        return movie
    
    @staticmethod
    def update_movie(db: Session, movie_id: int, movie_data: MovieUpdate) -> Optional[Movie]:
        """Update a movie"""
        movie = db.query(Movie).filter(Movie.id == movie_id).first()
        if not movie:
            return None
        
        update_data = movie_data.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(movie, field, value)
        
        db.commit()
        db.refresh(movie)
        return movie
    
    @staticmethod
    def delete_movie(db: Session, movie_id: int) -> bool:
        """Delete a movie"""
        movie = db.query(Movie).filter(Movie.id == movie_id).first()
        if not movie:
            return False
        
        db.delete(movie)
        db.commit()
        return True
