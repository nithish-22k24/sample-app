const env = require('./config/env');
const { connectDatabase, disconnectDatabase } = require('./config/database');
const app = require('./app');

let server;

async function start() {
  try {
    const db = await connectDatabase();
    console.log(`Database mode: ${db.mode}`);
  } catch (err) {
    console.warn(`MongoDB connection unavailable (${err.message}); falling back to memory store.`);
  }

  server = app.listen(env.port, () => {
    console.log(`BreakdownBuddy API running on http://localhost:${env.port}/api/v1`);
  });
}

async function shutdown(signal) {
  console.log(`Received ${signal}, shutting down gracefully...`);
  if (server) {
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  } else {
    await disconnectDatabase();
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

start();
