# API Documentation

## Base URL

```
http://localhost:3000/api
```

## Endpoints

### Health Check

**GET** `/health`

Returns the current health status of the application.

**Response:**
```json
{
  "status": "healthy",
  "timestamp": "2024-05-20T10:30:00.000Z",
  "uptime": 3600
}
```

### Version

**GET** `/api/version`

Returns version information about the application.

**Response:**
```json
{
  "name": "CSDA Unlocked",
  "version": "1.0.0",
  "environment": "production"
}
```

## Response Format

All API responses follow this format:

### Success Response

```json
{
  "success": true,
  "data": {},
  "message": "Operation successful"
}
```

### Error Response

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

## Status Codes

- `200 OK` - Request succeeded
- `201 Created` - Resource created successfully
- `400 Bad Request` - Invalid request
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Rate Limiting

Rate limiting may be implemented in the future with these headers:

```
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 999
X-RateLimit-Reset: 1640995200
```

## Authentication

Future API endpoints will require authentication via JWT tokens:

```
Authorization: Bearer <token>
```

## CORS

CORS is enabled for:
- Development: All origins (`*`)
- Production: Configured origins only

## Examples

### cURL

```bash
curl http://localhost:3000/health
```

### JavaScript Fetch

```javascript
fetch('http://localhost:3000/api/version')
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));
```

### Python Requests

```python
import requests

response = requests.get('http://localhost:3000/api/version')
data = response.json()
print(data)
```

## Future Endpoints

The following endpoints are planned for future releases:

- `GET /api/levels` - Retrieve all learning levels
- `GET /api/levels/:id` - Retrieve specific level
- `GET /api/progress` - Get user progress
- `POST /api/progress` - Update user progress
- `GET /api/badges` - Retrieve all badges
- `POST /api/feedback` - Submit feedback
