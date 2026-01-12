# Troubleshooting Guide

## Timeout Issues

### 1. Server Not Starting

**Symptoms:** Timeout errors when trying to access the API

**Solutions:**

1. **Check if server is running:**
   ```bash
   # Check if port 8000 is in use
   netstat -ano | findstr :8000  # Windows
   lsof -i :8000                 # Linux/Mac
   ```

2. **Start the server:**
   ```bash
   cd backend
   python run.py
   # or
   uvicorn main:app --reload --port 8000
   ```

3. **Check for import errors:**
   ```bash
   python -c "from main import app; print('Imports OK')"
   ```

### 2. Database Connection Timeout

**Symptoms:** Database operations timing out

**Solutions:**

1. **Delete and recreate database:**
   ```bash
   # Delete the database file
   rm movie_recommendation.db  # Linux/Mac
   del movie_recommendation.db  # Windows
   
   # Recreate it
   python init_db.py
   ```

2. **Check database file permissions:**
   - Make sure the database file is writable
   - Check disk space

3. **Use absolute path for database:**
   ```python
   # In database.py, change:
   DATABASE_URL = "sqlite:///C:/absolute/path/to/movie_recommendation.db"
   ```

### 3. Frontend Connection Timeout

**Symptoms:** Frontend can't connect to backend

**Solutions:**

1. **Verify backend is running:**
   - Visit http://localhost:8000/health
   - Should return: `{"status": "healthy"}`

2. **Check CORS settings:**
   - Make sure frontend URL is in `allow_origins` in `main.py`
   - Default: `["http://localhost:3000", "http://localhost:3001"]`

3. **Check API URL in frontend:**
   - Frontend should point to: `http://localhost:8000/api`

4. **Test with curl:**
   ```bash
   curl http://localhost:8000/health
   curl http://localhost:8000/api/auth/register -X POST -H "Content-Type: application/json" -d '{"full_name":"Test","email":"test@test.com","password":"test123"}'
   ```

### 4. Import Errors

**Symptoms:** ModuleNotFoundError or ImportError

**Solutions:**

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Check Python path:**
   ```bash
   # Make sure you're in the backend directory
   cd backend
   python -c "import sys; print(sys.path)"
   ```

3. **Use virtual environment:**
   ```bash
   python -m venv venv
   venv\Scripts\activate  # Windows
   source venv/bin/activate  # Linux/Mac
   pip install -r requirements.txt
   ```

### 5. JWT Token Issues

**Symptoms:** 401 Unauthorized errors

**Solutions:**

1. **Check token format:**
   - Must include `Bearer ` prefix
   - Format: `Authorization: Bearer <token>`

2. **Check token expiration:**
   - Tokens expire after 30 minutes
   - Get a new token by logging in again

3. **Verify token in jwt.io:**
   - Visit https://jwt.io
   - Paste your token to decode and verify

### 6. Port Already in Use

**Symptoms:** `Address already in use` error

**Solutions:**

1. **Find and kill process:**
   ```bash
   # Windows
   netstat -ano | findstr :8000
   taskkill /PID <PID> /F
   
   # Linux/Mac
   lsof -ti:8000 | xargs kill -9
   ```

2. **Use different port:**
   ```bash
   uvicorn main:app --reload --port 8001
   ```
   Then update frontend to use port 8001

### 7. Slow Response Times

**Symptoms:** Requests taking too long

**Solutions:**

1. **Check database size:**
   - Large databases can slow down queries
   - Consider adding indexes

2. **Check system resources:**
   - Monitor CPU and memory usage
   - Close unnecessary applications

3. **Optimize database:**
   ```python
   # In database.py, add:
   engine = create_engine(
       DATABASE_URL,
       pool_pre_ping=True,
       pool_size=10,
       max_overflow=20
   )
   ```

## Quick Diagnostic Commands

```bash
# Check if server is running
curl http://localhost:8000/health

# Test registration
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"full_name":"Test User","email":"test@example.com","password":"test123456"}'

# Test login
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123456"}'

# Check Python version
python --version

# Check installed packages
pip list | grep -i fastapi
pip list | grep -i sqlalchemy
```

## Common Error Messages

### "ModuleNotFoundError: No module named 'fastapi'"
**Solution:** `pip install -r requirements.txt`

### "sqlite3.OperationalError: database is locked"
**Solution:** Close other connections to the database, restart the server

### "401 Unauthorized"
**Solution:** Check JWT token, make sure it's not expired, include `Bearer ` prefix

### "500 Internal Server Error"
**Solution:** Check server logs, verify database connection, check for missing dependencies

## Getting Help

1. Check server logs for detailed error messages
2. Test endpoints using http://localhost:8000/docs
3. Verify all dependencies are installed: `pip list`
4. Check database file exists and is accessible
5. Verify Python version: `python --version` (should be 3.8+)
