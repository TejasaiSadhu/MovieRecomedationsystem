from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from typing import List
from database import get_db
from schemas.movie import MovieResponse
from services.recommendation_service import RecommendationService
from utils.jwt import get_current_user
from models.user import User

router = APIRouter(prefix="/recommendations", tags=["Recommendations"])

@router.get("", response_model=List[MovieResponse])
def get_recommendations(
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    """Get personalized movie recommendations for current user"""
    movies = RecommendationService.get_recommendations(db, current_user.id, limit)
    return [MovieResponse.model_validate(movie) for movie in movies]

@router.get("/similar/{movie_id}", response_model=List[MovieResponse])
def get_similar_movies(
    movie_id: int,
    limit: int = Query(10, ge=1, le=50),
    db: Session = Depends(get_db)
):
    """Get movies similar to a given movie"""
    movies = RecommendationService.get_similar_movies(db, movie_id, limit)
    return [MovieResponse.model_validate(movie) for movie in movies]
