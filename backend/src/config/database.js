const mongoose = require('mongoose');
const env = require('./env');

async function connectDatabase(uri = env.mongoUri) {
  if (!uri) {
    return { connected: false, mode: 'memory-fallback' };
  }
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000
  });
  return { connected: true, mode: 'mongodb' };
}

async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}

module.exports = { connectDatabase, disconnectDatabase, isDatabaseConnected };
