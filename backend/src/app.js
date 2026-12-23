const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const env = require('./config/env');
const apiRoutes = require('./routes');

const app = express();

app.use(cors({ origin: env.corsOrigin.split(',').map((s) => s.trim()), credentials: true }));
app.use(express.json({ limit: '256kb' }));
if (env.nodeEnv !== 'test') {
  app.use(morgan('dev'));
}

app.use('/api/v1', apiRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' });
});

app.use((err, _req, res, _next) => {
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    message: status >= 500 && env.nodeEnv === 'production' ? 'Internal server error.' : err.message,
    ...(err.details ? { details: err.details } : {})
  });
});

module.exports = app;
