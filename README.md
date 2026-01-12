# 🎬 Movie Recommendation System - Netflix Clone

A full-stack movie recommendation system with a beautiful Netflix-like interface, built with FastAPI (backend) and React (frontend).

## ✨ Features

### 🎯 Core Features
- ✅ User Authentication (JWT-based)
- ✅ Movie Browsing (Trending, Popular, Recent, by Genre)
- ✅ Search Functionality
- ✅ Favorites System
- ✅ Personalized Recommendations
- ✅ Movie Details Pages
- ✅ Similar Movies Suggestions

### 🎨 UI/UX Features
- ✅ Netflix-like Dark Theme
- ✅ Hero Section with Featured Movie
- ✅ Horizontal Scrolling Movie Rows
- ✅ Smooth Animations & Hover Effects
- ✅ Responsive Design (Mobile & Desktop)
- ✅ Real-time Search with Dropdown Results
- ✅ User Profile Menu

## 🚀 Quick Start

### Option 1: Using Batch Scripts (Windows)

1. **Start Backend:**
   - Double-click `start_backend.bat`
   - Wait for "Application startup complete"

2. **Start Frontend:**
   - Double-click `start_frontend.bat`
   - Browser will open automatically

### Option 2: Manual Start

#### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python init_db.py
python seed_movies.py
python run.py
```

#### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 📍 Access Points

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs
- **Health Check:** http://localhost:8000/health

## 🏗️ Project Structure

```
MovieRecommendationSystem/
├── backend/              # FastAPI Backend
│   ├── models/          # Database models
│   ├── schemas/         # Pydantic schemas
│   ├── routers/         # API routes
│   ├── services/        # Business logic
│   └── utils/           # Utilities
│
├── frontend/            # React Frontend
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API services
│   │   └── config/      # Configuration
│   └── public/          # Static files
│
├── START_HERE.md        # Quick start guide
├── PROJECT_SETUP.md     # Detailed setup
└── NETFLIX_FEATURES.md  # Feature documentation
```

## 🛠️ Technology Stack

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database operations
- **SQLite** - Database (can be upgraded to PostgreSQL)
- **JWT** - Authentication tokens
- **Pydantic** - Data validation
- **Bcrypt** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **CSS3** - Styling with Netflix-inspired design

## 📚 Documentation

- **[START_HERE.md](START_HERE.md)** - Quick start guide (2 minutes)
- **[PROJECT_SETUP.md](PROJECT_SETUP.md)** - Complete setup instructions
- **[NETFLIX_FEATURES.md](NETFLIX_FEATURES.md)** - Feature documentation
- **[FRONTEND_BACKEND_CONNECTION.md](FRONTEND_BACKEND_CONNECTION.md)** - Connection details

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Movies
- `GET /api/movies` - Get all movies (with filters)
- `GET /api/movies/{id}` - Get movie by ID
- `GET /api/movies/popular/list` - Popular movies
- `GET /api/movies/trending/list` - Trending movies
- `GET /api/movies/recent/list` - Recent movies
- `GET /api/movies/genre/{genre}` - Movies by genre
- `GET /api/movies/genres/list` - All genres

### Favorites
- `GET /api/favorites` - Get user favorites
- `POST /api/favorites/{movie_id}` - Add to favorites
- `DELETE /api/favorites/{movie_id}` - Remove from favorites

### Recommendations
- `GET /api/recommendations` - Personalized recommendations
- `GET /api/recommendations/similar/{movie_id}` - Similar movies

## 🐛 Troubleshooting

### Timeout Issues
- ✅ Timeout increased to 30 seconds
- ✅ Better error handling added
- ✅ Connection testing utility included

### Common Issues

**"Timeout exceeded"**
- Ensure backend is running on port 8000
- Check http://localhost:8000/health
- Restart backend server

**"Network Error"**
- Verify both servers are running
- Check CORS configuration
- Test backend directly: `curl http://localhost:8000/health`

**"No movies showing"**
- Run: `python seed_movies.py` in backend folder
- Check database file exists

## 📋 Requirements

### Backend
- Python 3.8+
- pip
- See `backend/requirements.txt`

### Frontend
- Node.js 14+
- npm
- See `frontend/package.json`

## 🎓 Learning Resources

- FastAPI: https://fastapi.tiangolo.com/
- React: https://react.dev/
- SQLAlchemy: https://www.sqlalchemy.org/

## 🤝 Contributing

This is a complete, production-ready project. Feel free to:
- Add more features
- Improve UI/UX
- Optimize performance
- Add tests
- Deploy to production

## 🚀 Deployment

### Push to GitHub

1. Follow the guide in **[GITHUB_PUSH.md](GITHUB_PUSH.md)**
2. Use Personal Access Token (not password) for authentication

### Deploy to Production

1. Read **[DEPLOYMENT.md](DEPLOYMENT.md)** for complete deployment guide
2. **Recommended Platforms:**
   - Backend: Railway or Render
   - Frontend: Vercel or Netlify
3. Set environment variables as documented
4. Update CORS origins with your frontend URL

### Quick Deploy Commands

```bash
# Push to GitHub
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
git push -u origin main
```

## 📝 License

This project is open source and available for educational purposes.

## 🎉 Enjoy!

Your Netflix-like Movie Recommendation System is ready to use!

For help, check the documentation files or visit http://localhost:8000/docs for API documentation.

## 🔗 Links

- **[GITHUB_PUSH.md](GITHUB_PUSH.md)** - How to push to GitHub
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Complete deployment guide
- **[START_HERE.md](START_HERE.md)** - Quick start guide
