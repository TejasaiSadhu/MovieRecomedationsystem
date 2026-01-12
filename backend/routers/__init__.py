from .auth import router as auth_router
from .movies import router as movies_router
from .favorites import router as favorites_router
from .recommendations import router as recommendations_router

__all__ = ["auth_router", "movies_router", "favorites_router", "recommendations_router"]
