const express = require('express');
const compression = require('compression');
const helmet = require('helmet');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(helmet());
app.use(compression());
app.use(cors());

// Serve static files from project root
const publicPath = path.join(__dirname, '..');
app.use(express.static(publicPath));
app.use(express.static(path.join(publicPath, 'public')));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API endpoints
app.get('/api/version', (req, res) => {
  res.json({
    name: 'CSDA Unlocked',
    version: '1.0.0',
    environment: 'production'
  });
});

// Serve root HTML
app.get('/', (req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Favicon - no content (prevents 404 crashes)
app.get('/favicon.ico', (req, res) => {
  res.status(204).end();
});

// Robots.txt - no content
app.get('/robots.txt', (req, res) => {
  res.status(204).end();
});

// SPA fallback - serve index.html for all unmatched routes
app.use((req, res) => {
  res.sendFile(path.join(publicPath, 'index.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// Export for Vercel serverless function
module.exports = app;
