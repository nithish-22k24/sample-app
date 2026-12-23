const env = require('./config/env');
const app = require('./app');

const server = app.listen(env.port, () => {
  console.log(`BreakdownBuddy API running on http://localhost:${env.port}/api/v1`);
});

function shutdown(signal) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
