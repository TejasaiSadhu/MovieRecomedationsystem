# 🎬 Movie Recommendation System - Complete Setup Guide

## 🚀 Quick Start (3 Steps)

### Step 1: Setup Backend
```bash
cd backend
pip install -r requirements.txt
python init_db.py
python seed_movies.py
python run.py
```

### Step 2: Setup Frontend
```bash
cd frontend
npm install
npm start
```

### Step 3: Access Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## ✅ Pre-Flight Checklist

Before starting, ensure:

- [ ] Python 3.8+ installed
- [ ] Node.js and npm installed
- [ ] Backend dependencies installed (`pip install -r requirements.txt`)
- [ ] Frontend dependencies installed (`npm install`)
- [ ] Database initialized (`python init_db.py`)
- [ ] Movies seeded (`python seed_movies.py`)

## 🔧 Detailed Setup

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Create virtual environment (recommended):**
   ```bash
   python -m venv venv
   # Windows
   venv\Scripts\activate
   # Linux/Mac
   source venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Initialize database:**
   ```bash
   python init_db.py
   ```

5. **Seed movies:**
   ```bash
   python seed_movies.py
   ```
   This adds 20 popular movies to your database.

6. **Start server:**
   ```bash
   python run.py
   # or
   uvicorn main:app --reload --port 8000
   ```

7. **Verify backend is running:**
   - Visit http://localhost:8000/health
   - Should return: `{"status": "healthy"}`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Verify frontend is running:**
   - Browser should open to http://localhost:3000
   - You should see the login page

## 🔗 Connection Verification

### Test Backend Connection

1. **Health Check:**
   ```bash
   curl http://localhost:8000/health
   ```

2. **Test API Endpoint:**
   ```bash
   curl http://localhost:8000/api/movies/popular/list
   ```

3. **Check Browser Console:**
   - Open DevTools (F12)
   - Check Network tab for API calls
   - Look for any CORS or connection errors

### Test Frontend Connection

1. **Open Browser Console:**
   - Press F12
   - Go to Console tab

2. **Check for errors:**
   - No red errors should appear
   - Network tab should show successful API calls

3. **Test Login:**
   - Register a new user
   - Login with credentials
   - Should redirect to home page

## 🎯 Features Available

### ✅ Implemented Features

1. **Authentication**
   - User registration
   - User login
   - JWT token management
   - Protected routes

2. **Movie Browsing**
   - Home page with hero section
   - Trending movies
   - Popular movies
   - Recent movies
   - Genre-based browsing
   - Movie search

3. **User Features**
   - Add/Remove favorites
   - Personalized recommendations
   - Movie details page
   - Similar movies

4. **UI/UX**
   - Netflix-like interface
   - Responsive design
   - Smooth animations
   - Dark theme

## 🐛 Troubleshooting

### Issue: "Timeout of 10000ms exceeded"

**Solutions:**

1. **Increase timeout (already done):**
   - Timeout increased to 30 seconds in `axiosConfig.js`

2. **Check backend is running:**
   ```bash
   # Check if port 8000 is in use
   netstat -ano | findstr :8000  # Windows
   lsof -i :8000                 # Linux/Mac
   ```

3. **Restart backend:**
   ```bash
   cd backend
   python run.py
   ```

4. **Check backend logs:**
   - Look for any errors in the terminal where backend is running
   - Check for database connection issues

### Issue: "Network Error: Unable to connect to server"

**Solutions:**

1. **Verify backend URL:**
   - Backend should be at `http://localhost:8000`
   - Check `frontend/src/config/axiosConfig.js`

2. **Check CORS:**
   - Backend CORS is configured for `http://localhost:3000`
   - If using different port, update `backend/main.py`

3. **Test backend directly:**
   ```bash
   curl http://localhost:8000/health
   ```

### Issue: "401 Unauthorized"

**Solutions:**

1. **Check token:**
   - Open DevTools → Application → Local Storage
   - Verify `token` key exists

2. **Re-login:**
   - Logout and login again
   - Token might have expired

### Issue: Movies not showing

**Solutions:**

1. **Seed movies:**
   ```bash
   cd backend
   python seed_movies.py
   ```

2. **Check database:**
   ```bash
   # Verify database file exists
   ls movie_recommendation.db  # Linux/Mac
   dir movie_recommendation.db  # Windows
   ```

3. **Check backend logs:**
   - Look for database errors
   - Verify tables are created

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Movies
- `GET /api/movies` - Get all movies (with filters)
- `GET /api/movies/{id}` - Get movie by ID
- `GET /api/movies/popular/list` - Get popular movies
- `GET /api/movies/trending/list` - Get trending movies
- `GET /api/movies/recent/list` - Get recent movies
- `GET /api/movies/genre/{genre}` - Get movies by genre
- `GET /api/movies/genres/list` - Get all genres

### Favorites
- `GET /api/favorites` - Get user favorites
- `GET /api/favorites/movies` - Get favorite movies
- `POST /api/favorites/{movie_id}` - Add to favorites
- `DELETE /api/favorites/{movie_id}` - Remove from favorites
- `GET /api/favorites/{movie_id}/check` - Check if favorite

### Recommendations
- `GET /api/recommendations` - Get personalized recommendations
- `GET /api/recommendations/similar/{movie_id}` - Get similar movies

## 🎨 Project Structure

```
MovieRecommendationSystem/
├── backend/
│   ├── main.py                 # FastAPI app
│   ├── database.py             # Database config
│   ├── init_db.py              # DB initialization
│   ├── seed_movies.py          # Movie seeding
│   ├── models/                 # Database models
│   ├── schemas/                # Pydantic schemas
│   ├── routers/                # API routes
│   ├── services/               # Business logic
│   └── utils/                   # Utilities
│
└── frontend/
    ├── src/
    │   ├── components/         # React components
    │   │   ├── Home/          # Home page
    │   │   ├── Movie/         # Movie components
    │   │   ├── Navbar/        # Navigation
    │   │   └── Auth/          # Authentication
    │   ├── services/          # API services
    │   ├── config/            # Configuration
    │   └── utils/             # Utilities
    └── public/                # Static files
```

## 🚀 Performance Tips

1. **Backend:**
   - Use PostgreSQL for production (instead of SQLite)
   - Add database indexes for better query performance
   - Implement caching for popular queries

2. **Frontend:**
   - Images are lazy-loaded
   - API calls are optimized with error handling
   - Components use React hooks efficiently

## 📝 Environment Variables

### Backend
Create `.env` file in `backend/`:
```env
DATABASE_URL=sqlite:///./movie_recommendation.db
SECRET_KEY=your-secret-key-here
```

### Frontend
Create `.env` file in `frontend/`:
```env
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

## ✅ Success Indicators

You'll know everything is working when:

1. ✅ Backend shows: "Application startup complete"
2. ✅ Frontend shows login page without errors
3. ✅ Can register a new user
4. ✅ Can login successfully
5. ✅ Home page shows movies
6. ✅ Can search for movies
7. ✅ Can add movies to favorites
8. ✅ Can view movie details

## 🎉 You're All Set!

Your Netflix-like Movie Recommendation System is ready to use!

For detailed API documentation, visit: http://localhost:8000/docs
