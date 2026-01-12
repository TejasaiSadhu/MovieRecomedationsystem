# Frontend-Backend Connection Guide

## ✅ Connection Status

The frontend has been successfully connected to the FastAPI backend!

## What Was Updated

### 1. **Auth Service** (`src/services/authService.js`)
- ✅ Updated to handle FastAPI response format (`access_token` instead of `token`)
- ✅ Updated error handling for FastAPI error format (`detail` field)
- ✅ Added field mapping (`name` → `full_name` for registration)
- ✅ Added helper methods: `getCurrentUser()`, `logout()`, `isAuthenticated()`, `getStoredUser()`

### 2. **Login Component** (`src/components/Auth/Login.js`)
- ✅ Updated to handle successful login and redirect to dashboard
- ✅ Added authentication check to redirect if already logged in
- ✅ Improved error handling

### 3. **Register Component** (`src/components/Auth/Register.js`)
- ✅ Updated to handle FastAPI response format
- ✅ Auto-login after registration (if token is returned)
- ✅ Improved error handling

### 4. **Dashboard Component** (NEW)
- ✅ Created new dashboard component for authenticated users
- ✅ Shows user information
- ✅ Includes logout functionality

### 5. **App Routing** (`src/App.js`)
- ✅ Added dashboard route
- ✅ Protected route handling

## API Endpoints Used

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/auth/register` | POST | User registration |
| `/api/auth/login` | POST | User login |
| `/api/auth/me` | GET | Get current user (protected) |

## Response Formats

### Success Response (Login/Register)
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john@example.com",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00"
  }
}
```

### Error Response
```json
{
  "detail": "Error message here"
}
```

## Testing the Connection

### Step 1: Start the Backend
```bash
cd backend
python run.py
# or
uvicorn main:app --reload --port 8000
```

Verify backend is running:
- Visit http://localhost:8000/health
- Should return: `{"status": "healthy"}`

### Step 2: Start the Frontend
```bash
cd frontend
npm start
```

Frontend will start on http://localhost:3000

### Step 3: Test Registration

1. Navigate to http://localhost:3000/register
2. Fill in the form:
   - Full Name: Test User
   - Email: test@example.com
   - Password: test123456
   - Confirm Password: test123456
3. Click "Sign Up"
4. Should redirect to dashboard if successful

### Step 4: Test Login

1. Navigate to http://localhost:3000/login
2. Enter credentials:
   - Email: test@example.com
   - Password: test123456
3. Click "Sign In"
4. Should redirect to dashboard if successful

### Step 5: Test Dashboard

1. After login, you should see the dashboard
2. User information should be displayed
3. Click "Logout" to test logout functionality

## Troubleshooting

### Issue: "Network Error: Unable to connect to server"

**Solution:**
1. Verify backend is running on port 8000
2. Check http://localhost:8000/health
3. Verify CORS is enabled in backend (should be already configured)

### Issue: "401 Unauthorized"

**Solution:**
1. Check if token is stored in localStorage
2. Open browser DevTools → Application → Local Storage
3. Verify `token` key exists
4. Try logging in again

### Issue: "CORS Error"

**Solution:**
1. Backend CORS is already configured for `http://localhost:3000`
2. If using a different port, update `main.py`:
   ```python
   allow_origins=["http://localhost:3000", "http://localhost:3001", "http://localhost:YOUR_PORT"]
   ```

### Issue: Registration fails with "Email already registered"

**Solution:**
- This is expected if the email is already in the database
- Try with a different email address

### Issue: Token not being sent

**Solution:**
1. Check browser DevTools → Network tab
2. Look for Authorization header in requests
3. Should be: `Authorization: Bearer <token>`
4. If missing, check localStorage for `token` key

## Browser DevTools Checklist

When testing, check:

1. **Console Tab:**
   - No CORS errors
   - No network errors
   - Check for any JavaScript errors

2. **Network Tab:**
   - Requests to `/api/auth/login` or `/api/auth/register`
   - Status codes: 200 (success), 400 (bad request), 401 (unauthorized)
   - Check request headers include `Content-Type: application/json`
   - Check response headers for CORS headers

3. **Application Tab → Local Storage:**
   - `token` key should exist after login
   - `user` key should contain user data

## Environment Variables (Optional)

If you need to change the backend URL, create a `.env` file in the `frontend` folder:

```env
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

Then update `src/config/axiosConfig.js` to use:
```javascript
baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000/api',
```

## Next Steps

1. ✅ Frontend connected to backend
2. ✅ Authentication working
3. ✅ JWT tokens being stored and sent
4. 🔄 Add movie browsing functionality
5. 🔄 Add favorites functionality
6. 🔄 Add recommendations

## Support

If you encounter issues:
1. Check backend logs for errors
2. Check browser console for frontend errors
3. Verify both servers are running
4. Test backend endpoints directly using http://localhost:8000/docs
