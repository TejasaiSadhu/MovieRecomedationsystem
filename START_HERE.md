# 🎬 Movie Recommendation System - START HERE

## ⚡ Quick Start (2 Minutes)

### 1. Start Backend
Open a terminal and run:
```bash
cd backend
python run.py
```
Wait for: `Application startup complete`

### 2. Start Frontend
Open another terminal and run:
```bash
cd frontend
npm start
```
Browser will open automatically to http://localhost:3000

### 3. First Time Setup (One-time)
If this is your first time, run these commands in the backend terminal:
```bash
cd backend
python init_db.py      # Creates database
python seed_movies.py  # Adds 20 movies
```

## ✅ Verify Everything Works

1. **Backend Health Check:**
   - Visit: http://localhost:8000/health
   - Should see: `{"status": "healthy"}`

2. **Frontend:**
   - Should see login page
   - No errors in browser console (F12)

3. **Test Registration:**
   - Click "Sign up"
   - Create an account
   - Should redirect to home page with movies

## 🎯 What You Get

- ✅ Netflix-like UI with dark theme
- ✅ Movie browsing with categories
- ✅ Search functionality
- ✅ Favorites system
- ✅ Personalized recommendations
- ✅ Movie details pages
- ✅ Responsive design

## 🐛 Quick Fixes

### "Timeout exceeded"
- Make sure backend is running
- Check http://localhost:8000/health
- Restart backend: `python run.py`

### "Network Error"
- Verify backend is on port 8000
- Check both terminals are running
- Restart both servers

### "No movies showing"
- Run: `python seed_movies.py` in backend folder
- Check backend logs for errors

## 📚 Full Documentation

- `PROJECT_SETUP.md` - Complete setup guide
- `NETFLIX_FEATURES.md` - Feature documentation
- `FRONTEND_BACKEND_CONNECTION.md` - Connection details

## 🎉 Ready to Go!

Once both servers are running, you're all set! Enjoy your Netflix-like movie app!
