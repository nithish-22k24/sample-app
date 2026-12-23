const express = require('express');
const { register, login, getProfile, updateProfile } = require('../controllers/authController');
const { getProblems, getDiyGuides, getMechanics, getMechanicById } = require('../controllers/catalogController');
const { listBookings, createBooking, updateBookingStatus } = require('../controllers/bookingController');
const { listContacts, createContact, deleteContact } = require('../controllers/contactController');
const { requireAuth } = require('../middleware/auth');
const { authLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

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
router.post('/auth/register', authLimiter, register);
router.post('/auth/login', authLimiter, login);
router.get('/problems', getProblems);
router.get('/diy-guides', getDiyGuides);
router.get('/mechanics', getMechanics);
router.get('/mechanics/:id', getMechanicById);

// Protected user endpoints
router.get('/users/me', requireAuth, getProfile);
router.patch('/users/me', requireAuth, updateProfile);
router.get('/bookings', requireAuth, listBookings);
router.post('/bookings', requireAuth, createBooking);
router.patch('/bookings/:id/status', requireAuth, updateBookingStatus);
router.get('/contacts', requireAuth, listContacts);
router.post('/contacts', requireAuth, createContact);
router.delete('/contacts/:id', requireAuth, deleteContact);

module.exports = router;
