# Architecture Documentation

## System Overview

CSDA Unlocked is a client-server web application with the following architecture:

```
┌─────────────────────────────────────────┐
│          Client Layer (Browser)         │
│  - HTML5                                │
│  - CSS3 with animations                 │
│  - Vanilla JavaScript                   │
└──────────────┬──────────────────────────┘
               │ HTTP/HTTPS
┌──────────────▼──────────────────────────┐
│       Server Layer (Node.js/Express)    │
│  - Static file serving                  │
│  - Health check endpoints               │
│  - API endpoints                        │
└──────────────┬──────────────────────────┘
               │
┌──────────────▼──────────────────────────┐
│       Static Assets (public/)           │
│  - CSS files                            │
│  - JavaScript files                     │
│  - Images                               │
│  - Fonts                                │
└─────────────────────────────────────────┘
```

## Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Styling and animations
- **Vanilla JavaScript** - Interactivity (if applicable)
- **Google Fonts** - Typography

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Compression** - Gzip middleware
- **Helmet** - Security headers
- **CORS** - Cross-origin support

### Deployment
- **Docker** - Containerization
- **Nginx** - Reverse proxy and web server
- **SSL/TLS** - HTTPS support

## Project Structure

```
3levels-of-learning/
├── public/                  # Static assets
│   ├── css/                # Stylesheets
│   ├── js/                 # JavaScript files
│   ├── images/             # Images
│   └── fonts/              # Custom fonts
├── config/                 # Configuration files
│   ├── production.json     # Production config
│   └── development.json    # Development config
├── docs/                   # Documentation
│   ├── DEPLOYMENT.md       # Deployment guide
│   ├── API.md             # API documentation
│   └── ARCHITECTURE.md    # This file
├── index.html             # Main HTML file
├── server.js              # Express server
├── package.json           # Dependencies
├── .env.example           # Environment template
├── .gitignore             # Git ignore rules
├── nginx.conf             # Nginx configuration
├── Dockerfile             # Docker image definition
└── README.md              # Project README
```

## Data Flow

### Page Load Flow

1. User requests `http://localhost:3000/`
2. Nginx/Express routes to `index.html`
3. Browser parses HTML, CSS, and JavaScript
4. Page renders with embedded styles
5. JavaScript executes for interactivity
6. Browser loads fonts from Google Fonts CDN

### Static Asset Serving

1. Requests for `/css/*`, `/js/*`, `/images/*` → `public/` directory
2. Cached with appropriate headers
3. Compressed with gzip
4. Served with security headers

## Key Features

### Performance
- Static asset caching
- Gzip compression
- Minified resources (future)
- Lazy loading (future)

### Security
- Helmet security headers
- CORS configuration
- HTTPS enforcement
- Input validation (future)

### Scalability
- Stateless server design
- Load balancer ready
- Containerized deployment
- Horizontal scaling support

## Configuration Management

Configuration is environment-dependent:

- **Development**: Minimal security, debug logging
- **Production**: Full security, info logging

Environment variables:
```bash
NODE_ENV=production
PORT=3000
HOST=0.0.0.0
```

## Deployment Architectures

### Single Server
```
┌─────────────┐
│  Nginx      │
├─────────────┤
│  Node.js    │
├─────────────┤
│  Static     │
│  Files      │
└─────────────┘
```

### Load Balanced
```
     ┌─────────────┐
     │  DNS        │
     └──────┬──────┘
     ┌──────▼──────┐
     │ Load        │
     │ Balancer    │
     └──────┬──────┘
┌────────┬──┴──┬────────┐
│        │     │        │
▼        ▼     ▼        ▼
[Node]  [Node] [Node]  [Node]
```

### Docker Deployment
```
┌─────────────────────┐
│  Docker Container   │
├─────────────────────┤
│  Nginx              │
│  Node.js            │
│  Dependencies       │
│  Static Files       │
└─────────────────────┘
```

## Error Handling

- **404 Errors**: Redirect to index.html for SPA routing
- **Server Errors**: Generic error page (future)
- **Logging**: Centralized error logging (future)

## Monitoring and Logging

- Health check endpoint: `/health`
- Status codes and response times
- Error stack traces
- Performance metrics (future)

## Security Considerations

1. **Headers**: Helmet provides default security headers
2. **CORS**: Configured per environment
3. **SSL/TLS**: Required in production
4. **Dependencies**: Regular security updates
5. **Input Validation**: Future implementation

## Scalability Considerations

- **Horizontal Scaling**: Stateless design enables multiple instances
- **Caching**: CDN support for static files
- **Database**: Ready for future database integration
- **Sessions**: Cookie-based or token-based (future)

## Future Architecture Enhancements

- Database integration (MongoDB/PostgreSQL)
- Real-time updates (WebSockets)
- User authentication system
- Content management system
- Analytics platform
- Microservices architecture
