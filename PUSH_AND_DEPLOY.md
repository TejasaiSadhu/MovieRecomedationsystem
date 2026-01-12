# 🚀 Complete Guide: Push to GitHub & Deploy

## 📤 Part 1: Push to GitHub

### Step-by-Step Instructions

1. **Open PowerShell** in your project folder:
   ```powershell
   cd "c:\Users\TEJA SAI\Downloads\MovieRecommendationSystem"
   ```

2. **Initialize Git** (if not done):
   ```powershell
   git init
   ```

3. **Add all files**:
   ```powershell
   git add .
   ```

4. **Create commit**:
   ```powershell
   git commit -m "Initial commit: Complete Movie Recommendation System"
   ```

5. **Set main branch**:
   ```powershell
   git branch -M main
   ```

6. **Add remote**:
   ```powershell
   git remote add origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
   ```

7. **Push to GitHub**:
   ```powershell
   git push -u origin main
   ```

### 🔑 Important: Personal Access Token

**You MUST use a Personal Access Token, not your password!**

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token (classic)"
3. Name: "MovieRecommendationSystem"
4. Select scope: ✅ **repo** (all checkboxes)
5. Generate and **copy the token**
6. When pushing, use:
   - Username: `sadhutejasai86@gmail.com`
   - Password: **Paste the token** (not your actual password)

## 🌐 Part 2: Deploy to Production

### Option A: Railway + Vercel (Recommended - Free)

#### Backend (Railway)

1. **Sign up**: https://railway.app (use GitHub login)

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose: `MovieRecomedationsystem`
   - Root Directory: `backend`

3. **Add PostgreSQL Database**:
   - Click "New" → "Database" → "PostgreSQL"
   - Copy the `DATABASE_URL`

4. **Set Environment Variables**:
   ```
   DATABASE_URL=<paste from PostgreSQL>
   SECRET_KEY=<generate random string>
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=30
   CORS_ORIGINS=https://your-frontend.vercel.app
   PORT=8000
   ```

5. **Deploy**: Railway will auto-deploy!

#### Frontend (Vercel)

1. **Sign up**: https://vercel.com (use GitHub login)

2. **Import Project**:
   - Click "New Project"
   - Import: `MovieRecomedationsystem`
   - Root Directory: `frontend`
   - Framework: React
   - Build Command: `npm run build`
   - Output Directory: `build`

3. **Set Environment Variable**:
   ```
   REACT_APP_API_BASE_URL=https://your-backend.railway.app/api
   ```

4. **Deploy**: Vercel will auto-deploy!

5. **Update Backend CORS**:
   - Go back to Railway
   - Update `CORS_ORIGINS` with your Vercel URL

### Option B: Render (Alternative)

#### Backend

1. Sign up: https://render.com
2. New → Web Service
3. Connect GitHub repo
4. Settings:
   - Build Command: `cd backend && pip install -r requirements.txt`
   - Start Command: `cd backend && python run.py`
5. Add PostgreSQL database
6. Set environment variables

#### Frontend

1. New → Static Site
2. Connect GitHub repo
3. Root Directory: `frontend`
4. Build Command: `npm run build`
5. Publish Directory: `build`

## ✅ Verification Checklist

After deployment:

- [ ] Backend health check works: `https://your-backend.railway.app/health`
- [ ] Frontend loads: `https://your-frontend.vercel.app`
- [ ] Can register new user
- [ ] Can login
- [ ] Movies display correctly
- [ ] Search works
- [ ] Favorites work
- [ ] No CORS errors in browser console

## 🐛 Common Deployment Issues

### Backend Issues

**Port Error:**
- Railway/Render sets PORT automatically
- Code already updated to use `os.getenv("PORT")`

**Database Error:**
- Make sure PostgreSQL is added
- Check DATABASE_URL is correct
- Run migrations if needed

**CORS Error:**
- Update CORS_ORIGINS with exact frontend URL
- Include protocol: `https://your-app.vercel.app`

### Frontend Issues

**API Calls Failing:**
- Check REACT_APP_API_BASE_URL is set
- Must start with `REACT_APP_` prefix
- Include `/api` at the end

**Build Fails:**
- Check Node version (use 16+)
- Run `npm install` locally first
- Check for syntax errors

## 📊 Deployment URLs

After deployment, you'll have:

- **Backend**: `https://your-app.railway.app`
- **Frontend**: `https://your-app.vercel.app`
- **API Docs**: `https://your-app.railway.app/docs`

## 🎉 Success!

Your Movie Recommendation System is now live! 🚀

Share your deployed URLs and enjoy your Netflix-like app!
