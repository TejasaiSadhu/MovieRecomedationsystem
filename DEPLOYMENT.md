# 🚀 Deployment Guide

This guide covers deploying the Movie Recommendation System to production.

## 📋 Prerequisites

- GitHub account
- Backend hosting (Railway, Render, Heroku, etc.)
- Frontend hosting (Vercel, Netlify, etc.)
- PostgreSQL database (for production)

## 🎯 Deployment Options

### Option 1: Railway (Recommended - Easy & Free)

#### Backend Deployment (Railway)

1. **Create Railway Account**
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy Backend**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your repository
   - Select `backend` folder
   - Railway will auto-detect Python

3. **Configure Environment Variables**
   ```
   DATABASE_URL=<PostgreSQL URL from Railway>
   SECRET_KEY=<Generate a strong random string>
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   CORS_ORIGINS=https://your-frontend-domain.vercel.app
   ```

4. **Add PostgreSQL Database**
   - In Railway dashboard, click "New" → "Database" → "PostgreSQL"
   - Copy the DATABASE_URL

5. **Update Backend Code**
   - Railway uses `PORT` environment variable automatically
   - Update `run.py` to use: `port = int(os.getenv("PORT", 8000))`

#### Frontend Deployment (Vercel)

1. **Create Vercel Account**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Deploy Frontend**
   - Click "New Project"
   - Import your GitHub repository
   - Set Root Directory to `frontend`
   - Framework Preset: React
   - Build Command: `npm run build`
   - Output Directory: `build`

3. **Configure Environment Variables**
   ```
   REACT_APP_API_BASE_URL=https://your-backend.railway.app/api
   ```

### Option 2: Render

#### Backend Deployment

1. Create account at [render.com](https://render.com)
2. New → Web Service
3. Connect GitHub repo
4. Settings:
   - Build Command: `cd backend && pip install -r requirements.txt`
   - Start Command: `cd backend && python run.py`
   - Environment: Python 3
5. Add PostgreSQL database
6. Set environment variables

#### Frontend Deployment

1. New → Static Site
2. Connect GitHub repo
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Publish Directory: `build`

### Option 3: Heroku

#### Backend Deployment

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create your-app-name`
4. Add PostgreSQL: `heroku addons:create heroku-postgresql:hobby-dev`
5. Set config vars:
   ```bash
   heroku config:set SECRET_KEY=your-secret-key
   heroku config:set CORS_ORIGINS=https://your-frontend.vercel.app
   ```
6. Deploy: `git push heroku main`

#### Frontend Deployment

Use Vercel or Netlify (easier than Heroku for static sites)

## 🔧 Production Configuration

### Backend Changes Needed

1. **Update `backend/run.py`:**
   ```python
   import os
   port = int(os.getenv("PORT", 8000))
   ```

2. **Update CORS in `backend/main.py`:**
   ```python
   origins = os.getenv("CORS_ORIGINS", "http://localhost:3000").split(",")
   ```

3. **Use PostgreSQL instead of SQLite:**
   - Update `DATABASE_URL` to PostgreSQL connection string
   - Install `psycopg2-binary` in requirements.txt

### Frontend Changes Needed

1. **Update API URL in `.env`:**
   ```
   REACT_APP_API_BASE_URL=https://your-backend-domain.com/api
   ```

2. **Build for production:**
   ```bash
   cd frontend
   npm run build
   ```

## 📝 Step-by-Step Deployment

### Step 1: Push to GitHub

```bash
cd "c:\Users\TEJA SAI\Downloads\MovieRecommendationSystem"
git init
git add .
git commit -m "Initial commit: Movie Recommendation System"
git branch -M main
git remote add origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
git push -u origin main
```

### Step 2: Deploy Backend

1. Choose platform (Railway recommended)
2. Connect GitHub repo
3. Set environment variables
4. Deploy

### Step 3: Deploy Frontend

1. Choose platform (Vercel recommended)
2. Connect GitHub repo
3. Set `REACT_APP_API_BASE_URL` to backend URL
4. Deploy

### Step 4: Update CORS

Update backend CORS_ORIGINS with frontend URL

## 🔒 Security Checklist

- [ ] Use strong SECRET_KEY
- [ ] Enable HTTPS
- [ ] Set proper CORS origins
- [ ] Use environment variables (never commit secrets)
- [ ] Use PostgreSQL in production (not SQLite)
- [ ] Enable rate limiting
- [ ] Add input validation

## 🐛 Troubleshooting

### Backend Issues

- **Port binding error**: Check PORT environment variable
- **Database connection**: Verify DATABASE_URL
- **CORS errors**: Check CORS_ORIGINS includes frontend URL

### Frontend Issues

- **API calls failing**: Check REACT_APP_API_BASE_URL
- **Build errors**: Check Node version (use 16+)
- **Environment variables**: Must start with REACT_APP_

## 📚 Additional Resources

- [Railway Docs](https://docs.railway.app)
- [Vercel Docs](https://vercel.com/docs)
- [Render Docs](https://render.com/docs)
- [FastAPI Deployment](https://fastapi.tiangolo.com/deployment/)
