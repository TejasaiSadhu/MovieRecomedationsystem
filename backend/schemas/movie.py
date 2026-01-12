from pydantic import BaseModel, Field, HttpUrl
from typing import Optional
from datetime import datetime

class MovieCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=200, description="Movie title")
    description: Optional[str] = Field(None, description="Movie description")
    genre: Optional[str] = Field(None, max_length=100, description="Movie genre")
    director: Optional[str] = Field(None, max_length=100, description="Movie director")
    year: Optional[int] = Field(None, ge=1888, le=2100, description="Release year")
    rating: Optional[float] = Field(None, ge=0.0, le=10.0, description="Movie rating")
    poster_url: Optional[str] = Field(None, max_length=500, description="Poster image URL")
    imdb_id: Optional[str] = Field(None, max_length=50, description="IMDB ID")

    class Config:
        json_schema_extra = {
            "example": {
                "title": "The Matrix",
                "description": "A computer hacker learns about the true nature of reality",
                "genre": "Sci-Fi",
                "director": "Wachowski Brothers",
                "year": 1999,
                "rating": 8.7,
                "poster_url": "https://example.com/poster.jpg",
                "imdb_id": "tt0133093"
            }
        }

class MovieUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=200)
    description: Optional[str] = None
    genre: Optional[str] = Field(None, max_length=100)
    director: Optional[str] = Field(None, max_length=100)
    year: Optional[int] = Field(None, ge=1888, le=2100)
    rating: Optional[float] = Field(None, ge=0.0, le=10.0)
    poster_url: Optional[str] = Field(None, max_length=500)
    imdb_id: Optional[str] = Field(None, max_length=50)

class MovieResponse(BaseModel):
    id: int
    title: str
    description: Optional[str]
    genre: Optional[str]
    director: Optional[str]
    year: Optional[int]
    rating: Optional[float]
    poster_url: Optional[str]
    imdb_id: Optional[str]
    created_at: datetime
    updated_at: Optional[datetime]

    class Config:
        from_attributes = True
