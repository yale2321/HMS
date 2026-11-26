const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/error.middleware');
const ApiError = require('./utils/ApiError');
const apiRoutes = require('./routes/index');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/api/v1/health', (req, res) => {
  res.json({ success: true, message: 'HMS API is running' });
});

// Mount ALL API routes under /api/v1
app.use('/api/v1', apiRoutes);

// 404 Handler
app.all('*', (req, res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;