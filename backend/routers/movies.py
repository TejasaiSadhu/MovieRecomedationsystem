from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from database import get_db
from schemas.movie import MovieCreate, MovieUpdate, MovieResponse
from services.movie_service import MovieService
from utils.jwt import get_current_user
from models.user import User

router = APIRouter(prefix="/movies", tags=["Movies"])

@router.get("", response_model=List[MovieResponse])
def get_movies(
    skip: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=100),
    genre: Optional[str] = None,
    search: Optional[str] = None,
    year: Optional[int] = None,
    db: Session = Depends(get_db)
):
    """Get all movies with optional filtering"""
    movies = MovieService.get_movies(db, skip=skip, limit=limit, genre=genre, search=search, year=year)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.get("/{movie_id}", response_model=MovieResponse)
def get_movie(movie_id: int, db: Session = Depends(get_db)):
    """Get a movie by ID"""
    movie = MovieService.get_movie_by_id(db, movie_id)
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found"
        )
    return MovieResponse.model_validate(movie)

@router.get("/genre/{genre}", response_model=List[MovieResponse])
def get_movies_by_genre(
    genre: str,
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get movies by genre"""
    movies = MovieService.get_movies_by_genre(db, genre, limit)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.get("/popular/list", response_model=List[MovieResponse])
def get_popular_movies(
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get popular movies"""
    movies = MovieService.get_popular_movies(db, limit)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.get("/recent/list", response_model=List[MovieResponse])
def get_recent_movies(
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get recently added movies"""
    movies = MovieService.get_recent_movies(db, limit)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.get("/trending/list", response_model=List[MovieResponse])
def get_trending_movies(
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db)
):
    """Get trending movies"""
    movies = MovieService.get_trending_movies(db, limit)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.get("/genres/list", response_model=List[str])
def get_all_genres(db: Session = Depends(get_db)):
    """Get all available genres"""
    return MovieService.get_all_genres(db)

@router.post("", response_model=MovieResponse, status_code=status.HTTP_201_CREATED)
def create_movie(
    movie_data: MovieCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Create a new movie (Admin only - for now, any authenticated user)"""
    movie = MovieService.create_movie(db, movie_data)
    return MovieResponse.model_validate(movie)

@router.put("/{movie_id}", response_model=MovieResponse)
def update_movie(
    movie_id: int,
    movie_data: MovieUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Update a movie"""
    movie = MovieService.update_movie(db, movie_id, movie_data)
    if not movie:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found"
        )
    return MovieResponse.model_validate(movie)

@router.delete("/{movie_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_movie(
    movie_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Delete a movie"""
    success = MovieService.delete_movie(db, movie_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Movie not found"
        )
