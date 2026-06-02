# Deployment Guide

This guide covers various deployment options for CSDA Unlocked.

## Pre-deployment Checklist

- [ ] All dependencies installed
- [ ] Environment variables configured
- [ ] Static assets optimized
- [ ] Security headers configured
- [ ] SSL/TLS certificates obtained
- [ ] Database backups created (if applicable)
- [ ] Monitoring configured
- [ ] Error logging setup

## Local Deployment

1. **Install dependencies:**
```bash
npm install
```

2. **Configure environment:**
```bash
cp .env.example .env
# Edit .env with appropriate values
```

3. **Start server:**
```bash
npm start
```

## Docker Deployment

### Building

```bash
docker build -t csda-unlocked:1.0.0 .
```

### Running

```bash
docker run -d \
  --name csda-unlocked \
  -p 3000:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  csda-unlocked:1.0.0
```

### Docker Compose

Create `docker-compose.yml`:

```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      NODE_ENV: production
      PORT: 3000
    restart: unless-stopped
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:3000/health"]
      interval: 30s
      timeout: 5s
      retries: 3
```

Run with:
```bash
docker-compose up -d
```

## Nginx Deployment

### Configuration

1. Update `nginx.conf` with your domain name and SSL paths
2. Copy to nginx config directory
3. Test configuration:
```bash
sudo nginx -t
```

4. Reload nginx:
```bash
sudo systemctl reload nginx
```

## Cloud Deployment

### Heroku

1. Create Heroku app:
```bash
heroku create csda-unlocked
```

2. Deploy:
```bash
git push heroku main
```

### AWS EC2

1. SSH into instance
2. Clone repository
3. Install Node.js and npm
4. Install PM2 for process management:
```bash
npm install -g pm2
```

5. Start app:
```bash
pm2 start server.js --name "csda-unlocked"
pm2 save
pm2 startup
```

### Google Cloud Run

```bash
gcloud run deploy csda-unlocked \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

## Performance Optimization

### Asset Optimization

- Minify CSS and JavaScript
- Compress images
- Use CDN for static files
- Enable gzip compression

### Caching Strategy

- Set appropriate cache headers
- Implement service workers
- Use browser caching for static assets

### Monitoring

- Setup error logging
- Monitor uptime
- Track performance metrics
- Setup alerts for issues

## Security Best Practices

1. **Environment Variables:** Never commit `.env` files
2. **SSL/TLS:** Always use HTTPS in production
3. **Headers:** Ensure security headers are set
4. **Dependencies:** Keep packages updated
5. **Backups:** Regular backup strategy

## Troubleshooting

### Port Already in Use

```bash
# Find process using port 3000
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Memory Issues

Monitor with:
```bash
# Check memory usage
ps aux | grep node

# Use PM2 monitoring
pm2 monit
```

### High CPU Usage

- Check for infinite loops
- Review async operations
- Monitor database queries

## Rollback Procedure

1. Identify previous stable version
2. Stop current deployment
3. Switch to previous version
4. Test functionality
5. Verify all endpoints
6. Monitor for issues

## Post-deployment

- [ ] Verify all endpoints working
- [ ] Test responsive design
- [ ] Check performance metrics
- [ ] Review error logs
- [ ] Monitor uptime
- [ ] Backup database
- [ ] Update documentation
