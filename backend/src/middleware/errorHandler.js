const env = require('../config/env');

function notFoundHandler(_req, res) {
  res.status(404).json({ success: false, message: 'Route not found.' });
}

function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: status >= 500 && env.nodeEnv === 'production' ? 'Internal server error.' : err.message,
    ...(err.details && env.nodeEnv !== 'production' ? { details: err.details } : {})
  });
}

module.exports = { notFoundHandler, errorHandler };
