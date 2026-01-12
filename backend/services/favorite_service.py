from sqlalchemy.orm import Session
from typing import List
from models.favorite import Favorite
from models.movie import Movie
from models.user import User
from fastapi import HTTPException, status

class FavoriteService:
    @staticmethod
    def get_user_favorites(db: Session, user_id: int) -> List[Favorite]:
        """Get all favorites for a user"""
        return db.query(Favorite).filter(Favorite.user_id == user_id).all()
    
    @staticmethod
    def get_user_favorite_movies(db: Session, user_id: int) -> List[Movie]:
        """Get all favorite movies for a user"""
        favorites = db.query(Favorite).filter(Favorite.user_id == user_id).all()
        return [fav.movie for fav in favorites if fav.movie]
    
    @staticmethod
    def add_favorite(db: Session, user_id: int, movie_id: int) -> Favorite:
        """Add a movie to user's favorites"""
        # Check if movie exists
        movie = db.query(Movie).filter(Movie.id == movie_id).first()
        if not movie:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Movie not found"
            )
        
        # Check if already favorited
        existing = db.query(Favorite).filter(
            Favorite.user_id == user_id,
            Favorite.movie_id == movie_id
        ).first()
        
        if existing:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Movie already in favorites"
            )
        
        favorite = Favorite(user_id=user_id, movie_id=movie_id)
        db.add(favorite)
        db.commit()
        db.refresh(favorite)
        return favorite
    
    @staticmethod
    def remove_favorite(db: Session, user_id: int, movie_id: int) -> bool:
        """Remove a movie from user's favorites"""
        favorite = db.query(Favorite).filter(
            Favorite.user_id == user_id,
            Favorite.movie_id == movie_id
        ).first()
        
        if not favorite:
            return False
        
        db.delete(favorite)
        db.commit()
        return True
    
    @staticmethod
    def is_favorite(db: Session, user_id: int, movie_id: int) -> bool:
        """Check if a movie is in user's favorites"""
        favorite = db.query(Favorite).filter(
            Favorite.user_id == user_id,
            Favorite.movie_id == movie_id
        ).first()
        return favorite is not None
