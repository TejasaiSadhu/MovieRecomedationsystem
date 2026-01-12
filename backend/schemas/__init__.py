from .auth import UserRegister, UserLogin, Token, UserResponse
from .movie import MovieCreate, MovieUpdate, MovieResponse
from .favorite import FavoriteCreate, FavoriteResponse

__all__ = [
    "UserRegister",
    "UserLogin",
    "Token",
    "UserResponse",
    "MovieCreate",
    "MovieUpdate",
    "MovieResponse",
    "FavoriteCreate",
    "FavoriteResponse",
]
