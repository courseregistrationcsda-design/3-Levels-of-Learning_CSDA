# CSDA Unlocked - Quick Start Guide

## Prerequisites

- Node.js 16+ and npm 8+
- OR Docker and Docker Compose
- OR Nginx (for reverse proxy)

## Quick Start - Local Development

### 1. Clone and Setup
```bash
cd 3levels-of-learning
npm install
cp .env.example .env
```

### 2. Start Server
```bash
npm start
```

### 3. Open Browser
Navigate to: `http://localhost:3000`

## Quick Start - Docker

### Using Docker Compose (Recommended)

```bash
docker-compose up -d
```

The application will be available at:
- **App**: `http://localhost:3000`
- **Health Check**: `http://localhost:3000/health`

### Useful Docker Commands

```bash
# View logs
docker-compose logs -f csda-unlocked

# Stop containers
docker-compose down

# Rebuild containers
docker-compose up -d --build

# View running containers
docker-compose ps
```

## Quick Start - Nginx Only

### 1. Install Nginx
```bash
# Ubuntu/Debian
sudo apt-get install nginx

# macOS
brew install nginx
```

### 2. Configure Nginx
```bash
# Copy configuration
sudo cp nginx.conf /etc/nginx/sites-available/csda

# Create symlink
sudo ln -s /etc/nginx/sites-available/csda /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### 3. Start Application
```bash
npm start
```

## Environment Variables

Create `.env` file (copy from `.env.example`):

```env
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
```

## Available Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/` | GET | Main application |
| `/health` | GET | Health check |
| `/api/version` | GET | Version information |

## Monitoring & Debugging

### Check Application Status
```bash
curl http://localhost:3000/health
```

### View Logs (Docker)
```bash
docker-compose logs -f csda-unlocked
```

### View Logs (Local)
```bash
# Terminal running npm start
# Logs output directly
```

## Common Issues & Solutions

### Port 3000 Already in Use
```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Docker Permission Error
```bash
# Run with sudo
sudo docker-compose up -d

# Or add user to docker group (one-time setup)
sudo usermod -aG docker $USER
newgrp docker
```

### Nginx Connection Refused
```bash
# Ensure Node app is running
npm start

# Check Nginx status
sudo systemctl status nginx

# Restart Nginx
sudo systemctl restart nginx
```

## Performance Tips

1. **Enable Caching**
   - Static assets cached for 1 year
   - Configure in nginx.conf

2. **Enable Compression**
   - Gzip compression enabled on 1000+ byte responses
   - Already configured in Express

3. **Use CDN**
   - Point `public/` folder to CDN
   - Serve fonts from Google CDN

## Security Checklist

- [ ] Update `.env` with production values
- [ ] Enable SSL/TLS certificates in nginx.conf
- [ ] Set secure CORS origins
- [ ] Regular dependency updates (`npm audit`)
- [ ] Monitor error logs
- [ ] Backup important data

## Next Steps

1. Read [DEPLOYMENT.md](docs/DEPLOYMENT.md) for production deployment
2. Read [API.md](docs/API.md) for API endpoints
3. Read [ARCHITECTURE.md](docs/ARCHITECTURE.md) for system design

## Support

For issues or questions:
1. Check error logs
2. Verify environment variables
3. Ensure all dependencies installed
4. Test endpoints with curl/Postman

---

Happy coding! 🚀
