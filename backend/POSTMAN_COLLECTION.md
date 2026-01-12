# Postman Collection Guide

## Setup

1. Import the following endpoints into Postman or use the provided curl commands
2. Base URL: `http://localhost:8000`

## Endpoints

### 1. Register User

**Method:** POST  
**URL:** `http://localhost:8000/api/auth/register`  
**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "full_name": "John Doe",
  "email": "john.doe@example.com",
  "password": "securepass123"
}
```

**Expected Response (201 Created):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john.doe@example.com",
    "is_active": true,
    "created_at": "2024-01-01T12:00:00"
  }
}
```

**cURL Command:**
```bash
curl -X POST "http://localhost:8000/api/auth/register" \
  -H "Content-Type: application/json" \
  -d '{
    "full_name": "John Doe",
    "email": "john.doe@example.com",
    "password": "securepass123"
  }'
```

---

### 2. Login

**Method:** POST  
**URL:** `http://localhost:8000/api/auth/login`  
**Headers:**
```
Content-Type: application/json
```

**Body (raw JSON):**
```json
{
  "email": "john.doe@example.com",
  "password": "securepass123"
}
```

**Expected Response (200 OK):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "user": {
    "id": 1,
    "full_name": "John Doe",
    "email": "john.doe@example.com",
    "is_active": true,
    "created_at": "2024-01-01T12:00:00"
  }
}
```

**cURL Command:**
```bash
curl -X POST "http://localhost:8000/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "securepass123"
  }'
```

---

### 3. Get Current User (Protected)

**Method:** GET  
**URL:** `http://localhost:8000/api/auth/me`  
**Headers:**
```
Content-Type: application/json
Authorization: Bearer <your_access_token>
```

**Expected Response (200 OK):**
```json
{
  "id": 1,
  "full_name": "John Doe",
  "email": "john.doe@example.com",
  "is_active": true,
  "created_at": "2024-01-01T12:00:00"
}
```

**cURL Command:**
```bash
curl -X GET "http://localhost:8000/api/auth/me" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_access_token>"
```

---

## Testing Workflow

1. **Register a new user** using endpoint #1
   - Copy the `access_token` from the response
   - Save it as an environment variable in Postman (e.g., `token`)

2. **Test login** using endpoint #2
   - Verify you get a new `access_token`
   - Update your saved token

3. **Test protected endpoint** using endpoint #3
   - Use the saved token in the Authorization header
   - Format: `Bearer <token>`

## Error Responses

### 400 Bad Request (Registration)
```json
{
  "detail": "Email already registered"
}
```

### 401 Unauthorized (Login)
```json
{
  "detail": "Incorrect email or password"
}
```

### 401 Unauthorized (Protected Endpoint)
```json
{
  "detail": "Could not validate credentials"
}
```

## Postman Environment Variables

Create a Postman environment with:
- `base_url`: `http://localhost:8000`
- `token`: (will be set after login/register)

Then use in requests:
- URL: `{{base_url}}/api/auth/login`
- Authorization: `Bearer {{token}}`
