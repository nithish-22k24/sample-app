const express = require('express');
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const { getProblems, getDiyGuides, getMechanics, getMechanicById } = require('../controllers/catalogController');
const { listBookings, createBooking, updateBookingStatus } = require('../controllers/bookingController');
const { listContacts, createContact, deleteContact } = require('../controllers/contactController');
const { verifyAuthToken } = require('../services/tokenService');
const { AppError } = require('../utils/errors');

const router = express.Router();

function requireAuthInline(req, _res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return next(new AppError(401, 'Authentication token required.'));
  }
  try {
    req.user = verifyAuthToken(header.slice(7));
    return next();
  } catch {
    return next(new AppError(401, 'Invalid or expired authentication token.'));
  }
}

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    data: {
      service: 'BreakdownBuddy API',
      status: 'ok',
      timestamp: new Date().toISOString()
    }
  });
});

// Public auth & catalog endpoints
router.post('/auth/register', register);
router.post('/auth/login', login);
router.get('/problems', getProblems);
router.get('/diy-guides', getDiyGuides);
router.get('/mechanics', getMechanics);
router.get('/mechanics/:id', getMechanicById);

// Protected endpoints
router.get('/users/me', requireAuthInline, getProfile);
router.patch('/users/me', requireAuthInline, updateProfile);
router.get('/bookings', requireAuthInline, listBookings);
router.post('/bookings', requireAuthInline, createBooking);
router.patch('/bookings/:id/status', requireAuthInline, updateBookingStatus);
router.get('/contacts', requireAuthInline, listContacts);
router.post('/contacts', requireAuthInline, createContact);
router.delete('/contacts/:id', requireAuthInline, deleteContact);

module.exports = router;
