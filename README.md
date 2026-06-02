# CSDA: Unlocked

A comprehensive learning platform featuring three levels of education content and interactive tracking.

## Overview

**CSDA: Unlocked** is a web-based learning platform that guides users through three levels of structured learning experiences. It includes interactive components, progress tracking, and a responsive design optimized for all devices.

## Features

- 📚 Three progressive learning levels (L1, L2, L3)
- 📊 Interactive progress tracking and statistics
- 🎨 Modern, responsive UI with smooth animations
- 🏆 Badge and achievement system
- 📱 Mobile-first design
- ♿ Accessible and semantic HTML

## Project Structure

```
.
├── public/                 # Static assets
│   ├── css/               # Stylesheets
│   ├── js/                # JavaScript files
│   ├── images/            # Images and graphics
│   └── fonts/             # Custom fonts
├── config/                # Configuration files
├── docs/                  # Documentation
├── index.html             # Main HTML file
├── server.js              # Node.js server
├── package.json           # Dependencies
├── .gitignore             # Git ignore rules
├── .env.example           # Environment variables example
├── nginx.conf             # Nginx configuration
└── Dockerfile             # Docker configuration
```

## Installation

### Prerequisites
- Node.js >= 16.0.0
- npm >= 8.0.0

### Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd 3levels-of-learning
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## Deployment

### Using Docker

1. Build the Docker image:
```bash
docker build -t csda-unlocked .
```

2. Run the container:
```bash
docker run -p 3000:3000 csda-unlocked
```

### Using Nginx

1. Copy `nginx.conf` to your nginx configuration:
```bash
sudo cp nginx.conf /etc/nginx/sites-available/csda
sudo ln -s /etc/nginx/sites-available/csda /etc/nginx/sites-enabled/
```

2. Test and reload Nginx:
```bash
sudo nginx -t
sudo systemctl reload nginx
```

### Environment Variables

Copy `.env.example` to `.env` and update values:
```bash
cp .env.example .env
```

## Development

### Scripts

- `npm start` - Start the production server
- `npm run dev` - Start with nodemon (auto-reload)
- `npm run build` - Build for production
- `npm test` - Run tests

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized images and assets
- Gzip compression enabled
- Minified CSS and JavaScript
- Smooth animations using CSS transitions

## Accessibility

- WCAG 2.1 AA compliant
- Semantic HTML structure
- Proper heading hierarchy
- Keyboard navigation support
- Screen reader friendly

## License

MIT License - See LICENSE file for details

## Support

For issues or questions, please contact the development team.

## Changelog

### Version 1.0.0
- Initial release
- Three learning levels implementation
- Progress tracking system
- Badge/achievement system
- Responsive design implementation
