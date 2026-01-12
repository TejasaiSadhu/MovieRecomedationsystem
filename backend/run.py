"""
Quick start script for the FastAPI backend
"""
import uvicorn
import sys
import os

def check_dependencies():
    """Check if required dependencies are installed"""
    try:
        import fastapi
        import sqlalchemy
        import jose
        import passlib
        return True
    except ImportError as e:
        print(f"❌ Missing dependency: {e}")
        print("Please run: pip install -r requirements.txt")
        return False

def main():
    """Main entry point"""
    print("=" * 50)
    print("Starting Movie Recommendation System Backend")
    print("=" * 50)
    
    # Check dependencies
    if not check_dependencies():
        sys.exit(1)
    
    # Check if database exists, if not create it
    db_path = "movie_recommendation.db"
    if not os.path.exists(db_path):
        print("Database not found. Creating database...")
        try:
            from init_db import init_db
            init_db()
        except Exception as e:
            print(f"Warning: Could not initialize database: {e}")
            print("You can run 'python init_db.py' manually later.")
    
    print("\nStarting server on http://0.0.0.0:8000")
    print("API Documentation: http://localhost:8000/docs")
    print("Health Check: http://localhost:8000/health")
    print("\nPress CTRL+C to stop the server")
    print("=" * 50 + "\n")
    
    try:
        uvicorn.run(
            "main:app",
            host="0.0.0.0",
            port=8000,
            reload=True,
            log_level="info",
            timeout_keep_alive=60,
            timeout_graceful_shutdown=30
        )
    except KeyboardInterrupt:
        print("\n\nServer stopped by user.")
    except Exception as e:
        print(f"\n❌ Error starting server: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()
