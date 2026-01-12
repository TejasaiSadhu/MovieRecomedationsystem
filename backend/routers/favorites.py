from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from schemas.favorite import FavoriteResponse
from schemas.movie import MovieResponse
from services.favorite_service import FavoriteService
from utils.jwt import get_current_user
from models.user import User

router = APIRouter(prefix="/favorites", tags=["Favorites"])

@router.get("", response_model=List[FavoriteResponse])
def get_favorites(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all favorites for current user"""
    favorites = FavoriteService.get_user_favorites(db, current_user.id)
    return [FavoriteResponse.model_validate(fav) for fav in favorites]

@router.get("/movies", response_model=List[MovieResponse])
def get_favorite_movies(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get all favorite movies for current user"""
    movies = FavoriteService.get_user_favorite_movies(db, current_user.id)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.post("/{movie_id}", response_model=FavoriteResponse, status_code=status.HTTP_201_CREATED)
def add_favorite(
    movie_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Add a movie to favorites"""
    favorite = FavoriteService.add_favorite(db, current_user.id, movie_id)
    return FavoriteResponse.model_validate(favorite)

@router.delete("/{movie_id}", status_code=status.HTTP_204_NO_CONTENT)
def remove_favorite(
    movie_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Remove a movie from favorites"""
    success = FavoriteService.remove_favorite(db, current_user.id, movie_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Favorite not found"
        )

@router.get("/{movie_id}/check", response_model=dict)
def check_favorite(
    movie_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Check if a movie is in favorites"""
    is_fav = FavoriteService.is_favorite(db, current_user.id, movie_id)
    return {"is_favorite": is_fav}
