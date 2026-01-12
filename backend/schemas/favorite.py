from pydantic import BaseModel
from datetime import datetime
from schemas.movie import MovieResponse

class FavoriteCreate(BaseModel):
    movie_id: int

    class Config:
        json_schema_extra = {
            "example": {
                "movie_id": 1
            }
        }

class FavoriteResponse(BaseModel):
    id: int
    user_id: int
    movie_id: int
    created_at: datetime
    movie: MovieResponse

    class Config:
        from_attributes = True
