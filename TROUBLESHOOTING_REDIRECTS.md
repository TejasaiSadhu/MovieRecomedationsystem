# 🔧 Troubleshooting Redirects & Timeout Issues

## ✅ Fixed Issues

### 1. Registration Redirect
- **Before:** Not redirecting after registration
- **After:** Now redirects to `/home` immediately after successful registration (since backend returns token)
- **Code:** `Register.js` - Fixed redirect logic

### 2. Login Redirect  
- **Before:** Redirecting to `/dashboard` (which doesn't exist)
- **After:** Now redirects to `/home` immediately after successful login
- **Code:** `Login.js` - Changed redirect from `/dashboard` to `/home`

### 3. Timeout Error Handling
- **Before:** Generic timeout errors
- **After:** Specific error messages with instructions
- **Code:** `authService.js` - Better timeout detection and messages

## 🎯 How Redirects Work Now

### Registration Flow
1. User fills registration form
2. Submits → Backend creates user and returns JWT token
3. Token stored in localStorage
4. **Immediately redirects to `/home`** (user is logged in)

### Login Flow
1. User enters credentials
2. Submits → Backend validates and returns JWT token
3. Token stored in localStorage
4. **Immediately redirects to `/home`** (500ms delay for UX)

## 🐛 Common Issues & Solutions

### Issue: "Request timeout"
**Solution:**
1. Check if backend is running:
   ```bash
   # In backend terminal, you should see:
   # "Application startup complete"
   ```

2. Test backend health:
   - Visit: http://localhost:8000/health
   - Should return: `{"status": "healthy"}`

3. Restart backend:
   ```bash
   cd backend
   python run.py
   ```

### Issue: Not redirecting after registration
**Check:**
1. Open browser DevTools (F12) → Console
2. Look for errors
3. Check Network tab for API response
4. Verify token is stored: DevTools → Application → Local Storage → `token`

**Solution:**
- Backend must be running
- Registration endpoint must return `access_token`
- Check backend logs for errors

### Issue: Not redirecting after login
**Check:**
1. Verify login API call succeeds (Network tab)
2. Check if token is stored in localStorage
3. Verify response contains `access_token`

**Solution:**
- Ensure backend is running
- Check credentials are correct
- Verify backend `/api/auth/login` endpoint works

## 🔍 Debugging Steps

### Step 1: Verify Backend is Running
```bash
# Terminal 1
cd backend
python run.py
# Should see: "Application startup complete"
```

### Step 2: Test Backend Endpoint
```bash
# In browser or Postman
curl http://localhost:8000/health
# Should return: {"status": "healthy"}
```

### Step 3: Check Browser Console
1. Open DevTools (F12)
2. Go to Console tab
3. Look for:
   - ✅ No red errors
   - ✅ API calls showing 200 status
   - ✅ Token stored in localStorage

### Step 4: Check Network Tab
1. DevTools → Network tab
2. Try registration/login
3. Look for:
   - `/api/auth/register` or `/api/auth/login` request
   - Status should be 200 (success)
   - Response should contain `access_token`

## 📝 Expected Behavior

### After Registration
- ✅ Success message (if any)
- ✅ Token stored in localStorage
- ✅ **Redirects to `/home` immediately**
- ✅ Home page shows movies

### After Login
- ✅ Success message: "Login successful! Redirecting..."
- ✅ Token stored in localStorage
- ✅ **Redirects to `/home` after 500ms**
- ✅ Home page shows movies

## 🚨 If Still Not Working

1. **Clear browser cache and localStorage:**
   ```javascript
   // In browser console (F12)
   localStorage.clear();
   location.reload();
   ```

2. **Check backend logs:**
   - Look for errors in backend terminal
   - Check for database connection issues
   - Verify CORS is configured

3. **Verify routes:**
   - `/home` route exists in `App.js`
   - Home component loads correctly
   - No route conflicts

4. **Test manually:**
   ```bash
   # Test registration
   curl -X POST http://localhost:8000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"full_name":"Test","email":"test@test.com","password":"test123456"}'
   
   # Should return token
   ```

## ✅ Success Indicators

You'll know it's working when:
- ✅ Registration redirects to home page
- ✅ Login redirects to home page
- ✅ Home page shows movies
- ✅ No errors in console
- ✅ Token exists in localStorage
- ✅ Connection status shows "connected" (if backend is running)

## 🎉 Quick Fix Checklist

- [ ] Backend is running on port 8000
- [ ] Frontend is running on port 3000
- [ ] No errors in browser console
- [ ] No errors in backend terminal
- [ ] Backend health check works: http://localhost:8000/health
- [ ] Token is stored after registration/login
- [ ] Routes are correct in App.js

If all checked, redirects should work perfectly! 🚀
