# Quick Setup Guide

## Prerequisites
- Python 3.8 or higher
- pip (Python package manager)

## Step-by-Step Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Create Virtual Environment (Recommended)
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 3.5. Test Setup (Optional but Recommended)
```bash
python test_setup.py
```

This will verify all imports, database connection, and utilities are working correctly.

### 4. Initialize Database
```bash
python init_db.py
```

This creates `movie_recommendation.db` with all required tables (users, movies, favorites).

### 5. Start the Server

**Option A: Using the run script**
```bash
python run.py
```

**Option B: Using uvicorn directly**
```bash
uvicorn main:app --reload --port 8000
```

### 6. Verify Installation

Open your browser and visit:
- API Root: http://localhost:8000
- Interactive API Docs: http://localhost:8000/docs
- Alternative Docs: http://localhost:8000/redoc

## Testing with Postman

See `POSTMAN_COLLECTION.md` for detailed Postman testing instructions.

### Quick Test Commands

**Register User:**
```bash
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{"full_name": "Test User", "email": "test@example.com", "password": "test123456"}'
```

**Login:**
```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "test123456"}'
```

**Get Current User (replace TOKEN with actual token):**
```bash
curl -X GET "http://localhost:8000/api/auth/me" \
  -H "Authorization: Bearer TOKEN"
```

## Project Structure

```
backend/
├── main.py              # FastAPI app entry point
├── database.py          # Database configuration
├── init_db.py          # Database initialization
├── run.py              # Quick start script
├── requirements.txt    # Dependencies
├── models/            # Database models
├── schemas/           # Pydantic schemas
├── routers/           # API routes
├── services/          # Business logic
└── utils/             # Utilities (JWT, password)
```

## Troubleshooting

### Timeout Issues

If you're experiencing timeout errors:

1. **Verify server is running:**
   ```bash
   curl http://localhost:8000/health
   # Should return: {"status": "healthy"}
   ```

2. **Check for import errors:**
   ```bash
   python test_setup.py
   ```

3. **Restart the server:**
   - Stop the server (CTRL+C)
   - Delete `movie_recommendation.db` if it exists
   - Run `python init_db.py`
   - Start server again: `python run.py`

4. **Check database connection:**
   - Make sure the database file is not locked
   - Check file permissions
   - Try using absolute path in `database.py`

See `TROUBLESHOOTING.md` for detailed troubleshooting steps.

### Port Already in Use
If port 8000 is already in use:
```bash
uvicorn main:app --reload --port 8001
```
Then update frontend to use port 8001.

### Database Errors
Delete `movie_recommendation.db` and run `python init_db.py` again.

### Import Errors
Make sure you're in the `backend` directory and all dependencies are installed:
```bash
pip install -r requirements.txt
```

### JWT Token Issues
- Tokens expire after 30 minutes
- Make sure to include `Bearer ` prefix in Authorization header
- Format: `Authorization: Bearer <token>`

## Next Steps

1. ✅ Backend is set up and running
2. ✅ Database tables are created
3. ✅ JWT authentication is configured
4. ✅ Test endpoints with Postman
5. 🔄 Connect frontend to backend
6. 🔄 Add movie and favorite endpoints (if needed)

## Support

For detailed API documentation, visit http://localhost:8000/docs when the server is running.
