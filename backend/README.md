# Movie Recommendation System - Backend

FastAPI backend with JWT authentication, SQLAlchemy ORM, and structured project architecture.

## Project Structure

```
backend/
├── main.py                 # FastAPI application entry point
├── database.py             # Database configuration and session management
├── requirements.txt        # Python dependencies
├── init_db.py             # Database initialization script
├── models/                # SQLAlchemy database models
│   ├── __init__.py
│   ├── user.py           # User model
│   ├── movie.py          # Movie model
│   └── favorite.py       # Favorite model
├── schemas/              # Pydantic schemas for request/response validation
│   ├── __init__.py
│   ├── auth.py           # Authentication schemas
│   ├── movie.py          # Movie schemas
│   └── favorite.py       # Favorite schemas
├── routers/              # API route handlers
│   ├── __init__.py
│   └── auth.py           # Authentication routes
├── services/             # Business logic layer
│   ├── __init__.py
│   └── auth_service.py   # Authentication service
└── utils/                # Utility functions
    ├── __init__.py
    ├── jwt.py           # JWT token utilities
    └── password.py      # Password hashing utilities
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
pip install -r requirements.txt
```

### 2. Initialize Database

```bash
python init_db.py
```

This will create the SQLite database file `movie_recommendation.db` with all required tables.

### 3. Run the Server

```bash
uvicorn main:app --reload --port 8000
```

The API will be available at:
- API: http://localhost:8000
- Interactive Docs: http://localhost:8000/docs
- Alternative Docs: http://localhost:8000/redoc

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `GET /api/auth/me` - Get current user info (requires authentication)

### Request/Response Examples

#### Register User

**Request:**
```json
POST /api/auth/register
{
  "full_name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john.doe@example.com",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00"
  }
}
```

#### Login

**Request:**
```json
POST /api/auth/login
{
  "email": "john.doe@example.com",
  "password": "securepassword123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john.doe@example.com",
    "is_active": true,
    "created_at": "2024-01-01T00:00:00"
  }
}
```

#### Get Current User (Protected)

**Request:**
```
GET /api/auth/me
Headers: Authorization: Bearer <access_token>
```

**Response:**
```json
{
  "id": 1,
  "full_name": "John Doe",
  "email": "john.doe@example.com",
  "is_active": true,
  "created_at": "2024-01-01T00:00:00"
}
```

## Database Schema

### Users Table
- `id` (Primary Key)
- `full_name` (String)
- `email` (String, Unique)
- `password` (String, Hashed)
- `is_active` (Boolean)
- `created_at` (DateTime)
- `updated_at` (DateTime)

### Movies Table
- `id` (Primary Key)
- `title` (String)
- `description` (Text)
- `genre` (String)
- `director` (String)
- `year` (Integer)
- `rating` (Float)
- `poster_url` (String)
- `imdb_id` (String, Unique)
- `created_at` (DateTime)
- `updated_at` (DateTime)

### Favorites Table
- `id` (Primary Key)
- `user_id` (Foreign Key -> users.id)
- `movie_id` (Foreign Key -> movies.id)
- `created_at` (DateTime)
- Unique constraint on (user_id, movie_id)

## Testing with Postman

### 1. Register a User

1. Create a new POST request to `http://localhost:8000/api/auth/register`
2. Set Headers: `Content-Type: application/json`
3. Body (raw JSON):
```json
{
  "full_name": "Test User",
  "email": "test@example.com",
  "password": "test123456"
}
```
4. Send request and copy the `access_token` from response

### 2. Login

1. Create a new POST request to `http://localhost:8000/api/auth/login`
2. Set Headers: `Content-Type: application/json`
3. Body (raw JSON):
```json
{
  "email": "test@example.com",
  "password": "test123456"
}
```
4. Send request and copy the `access_token` from response

### 3. Get Current User (Protected Endpoint)

1. Create a new GET request to `http://localhost:8000/api/auth/me`
2. Set Headers:
   - `Content-Type: application/json`
   - `Authorization: Bearer <your_access_token>`
3. Send request

## Security Features

- **Password Hashing**: Uses bcrypt for secure password storage
- **JWT Authentication**: Secure token-based authentication
- **Token Expiration**: Tokens expire after 30 minutes (configurable)
- **Input Validation**: Pydantic schemas validate all inputs
- **CORS Protection**: Configured for specific origins

## Environment Variables

Create a `.env` file (see `.env.example`) for production:

```env
DATABASE_URL=sqlite:///./movie_recommendation.db
SECRET_KEY=your-strong-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
```

## Notes

- Default database is SQLite for simplicity
- For production, consider using PostgreSQL
- Change `SECRET_KEY` in `utils/jwt.py` to a strong random key
- Token expiration is set to 30 minutes by default
