const { verifyAuthToken } = require('../services/tokenService');
const { AppError } = require('../utils/errors');

function requireAuth(req, _res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return next(new AppError(401, 'Authentication token required.'));
  }
  try {
    req.user = verifyAuthToken(header.slice(7).trim());
    return next();
  } catch {
    return next(new AppError(401, 'Invalid or expired authentication token.'));
  }
}

function requireRole(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError(403, 'Insufficient permissions for this action.'));
    }
    return next();
  };
}

module.exports = { requireAuth, requireRole };
