"""
Database initialization script
Run this script to create all database tables
"""
from database import engine, Base
from models.user import User
from models.movie import Movie
from models.favorite import Favorite

def init_db():
    """Initialize database by creating all tables"""
    print("Creating database tables...")
    Base.metadata.create_all(bind=engine)
    print("Database tables created successfully!")
    print("Tables created: users, movies, favorites")

if __name__ == "__main__":
    init_db()
