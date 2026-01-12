from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
from routers.auth import router as auth_router
from routers.movies import router as movies_router
from routers.favorites import router as favorites_router
from routers.recommendations import router as recommendations_router
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Create database tables (non-blocking)
try:
    logger.info("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    logger.info("Database tables created successfully!")
except Exception as e:
    logger.error(f"Error creating database tables: {e}")
    # Continue anyway - tables might already exist

# Initialize FastAPI app
app = FastAPI(
    title="Movie Recommendation System API",
    description="Backend API for Movie Recommendation System with JWT Authentication",
    version="1.0.0"
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth_router, prefix="/api")
app.include_router(movies_router, prefix="/api")
app.include_router(favorites_router, prefix="/api")
app.include_router(recommendations_router, prefix="/api")

@app.get("/")
def root():
    """Root endpoint"""
    return {
        "message": "Movie Recommendation System API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.get("/health")
def health_check():
    """Health check endpoint"""
    return {"status": "healthy"}
