# 📤 Push to GitHub - Step by Step Guide

Follow these steps to push your project to GitHub.

## ✅ Step 1: Open PowerShell/Terminal

Navigate to your project directory:
```powershell
cd "c:\Users\TEJA SAI\Downloads\MovieRecommendationSystem"
```

## ✅ Step 2: Initialize Git (if not already done)

```powershell
git init
```

## ✅ Step 3: Check Git Status

```powershell
git status
```

You should see all your files listed as untracked.

## ✅ Step 4: Add All Files

```powershell
git add .
```

## ✅ Step 5: Create Initial Commit

```powershell
git commit -m "Initial commit: Movie Recommendation System with full features"
```

## ✅ Step 6: Set Main Branch

```powershell
git branch -M main
```

## ✅ Step 7: Add Remote Repository

```powershell
git remote add origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
```

If you get an error that remote already exists, use:
```powershell
git remote set-url origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
```

## ✅ Step 8: Push to GitHub

```powershell
git push -u origin main
```

**When prompted:**
- Username: `sadhutejasai86@gmail.com`
- Password: Use a **Personal Access Token** (not your GitHub password)

### 🔑 How to Create Personal Access Token:

1. Go to GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Click "Generate new token (classic)"
3. Name it: "MovieRecommendationSystem"
4. Select scopes: ✅ `repo` (all checkboxes under repo)
5. Click "Generate token"
6. **Copy the token immediately** (you won't see it again)
7. Use this token as your password when pushing

## ✅ Step 9: Verify Push

Visit: https://github.com/TejasaiSadhu/MovieRecomedationsystem

You should see all your files!

## 🐛 Troubleshooting

### Error: "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
```

### Error: "Authentication failed"
- Make sure you're using a Personal Access Token, not your password
- Token must have `repo` scope

### Error: "Permission denied"
- Check that you're logged into the correct GitHub account
- Verify repository name matches exactly

### Error: "Large files"
If you have large files (>100MB), they won't be pushed. Check `.gitignore` excludes:
- `*.db` files (database)
- `node_modules/`
- `venv/`
- `__pycache__/`

## ✅ Next Steps

After successful push:
1. Read `DEPLOYMENT.md` for deployment instructions
2. Deploy backend to Railway/Render
3. Deploy frontend to Vercel/Netlify
4. Update environment variables
5. Test your deployed application!

## 📝 Quick Command Summary

```powershell
cd "c:\Users\TEJA SAI\Downloads\MovieRecommendationSystem"
git init
git add .
git commit -m "Initial commit: Movie Recommendation System"
git branch -M main
git remote add origin https://github.com/TejasaiSadhu/MovieRecomedationsystem.git
git push -u origin main
```

**Remember:** Use Personal Access Token as password, not your GitHub password!
