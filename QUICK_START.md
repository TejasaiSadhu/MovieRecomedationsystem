# ⚡ QUICK START - Get Running in 2 Minutes

## 🎯 Step-by-Step

### Terminal 1: Backend
```bash
cd backend
python run.py
```
✅ Wait for: `Application startup complete`

### Terminal 2: Frontend  
```bash
cd frontend
npm start
```
✅ Browser opens to http://localhost:3000

### First Time Only
```bash
cd backend
python init_db.py      # Creates database
python seed_movies.py  # Adds 20 movies
```

## ✅ Verify It Works

1. **Backend:** http://localhost:8000/health → `{"status": "healthy"}`
2. **Frontend:** http://localhost:3000 → Login page appears
3. **Register:** Create account → Redirects to home with movies

## 🎬 What You'll See

- Netflix-like dark interface
- Hero section with featured movie
- Movie rows (Trending, Popular, Recent, etc.)
- Search bar in navbar
- User menu in top right

## 🐛 Quick Fixes

**Timeout Error?**
- ✅ Already fixed! Timeout increased to 30s
- Make sure backend is running
- Check http://localhost:8000/health

**No Movies?**
- Run: `python seed_movies.py` in backend folder

**Connection Error?**
- Verify backend is on port 8000
- Check both terminals are running
- Restart both servers

## 📚 Need More Help?

- `START_HERE.md` - Detailed quick start
- `PROJECT_SETUP.md` - Complete setup guide
- `README.md` - Full project documentation

## 🎉 That's It!

Your Netflix-like movie app is ready! 🍿
