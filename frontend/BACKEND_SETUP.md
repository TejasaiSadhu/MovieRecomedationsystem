# Backend Setup Guide

## Network Error Troubleshooting

If you're seeing the error: **"Network Error: Unable to connect to server"**, follow these steps:

### 1. Check Backend Server Status

The frontend is configured to connect to: **`http://localhost:8000/api`**

Make sure your backend server is:
- ✅ Running on port 8000
- ✅ Accessible at `http://localhost:8000`
- ✅ Has CORS enabled for `http://localhost:3000` (React default port)

### 2. Verify Backend Endpoints

Your backend should have these endpoints:
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### 3. Configure API URL (if different)

If your backend runs on a different URL, create a `.env` file in the `frontend` folder:

```env
REACT_APP_API_BASE_URL=http://localhost:8000/api
```

Replace `8000` with your backend port if different.

### 4. Start Your Backend Server

Make sure your backend server is running before starting the frontend:

```bash
# Example: If using Python/FastAPI
cd backend
python -m uvicorn main:app --reload --port 8000

# Example: If using Node.js/Express
cd backend
npm start

# Example: If using Django
cd backend
python manage.py runserver 8000
```

### 5. Test Backend Connection

You can test if your backend is running by visiting:
- `http://localhost:8000/api` (or your configured URL)
- Check browser console for connection status

### 6. CORS Configuration

If you see CORS errors, make sure your backend allows requests from:
- `http://localhost:3000` (React dev server)

### 7. Common Issues

**Issue:** Network Error persists
- **Solution:** Check if firewall or antivirus is blocking the connection

**Issue:** Connection refused
- **Solution:** Ensure backend is running on the correct port

**Issue:** CORS errors
- **Solution:** Configure CORS in your backend to allow frontend origin

---

## Quick Checklist

- [ ] Backend server is running
- [ ] Backend is on port 8000 (or update `.env` file)
- [ ] CORS is configured for frontend
- [ ] API endpoints are accessible (`/api/auth/login`, `/api/auth/register`)
- [ ] No firewall blocking localhost connections

