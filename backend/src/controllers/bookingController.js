const { z } = require('zod');
const store = require('../repositories/memoryStore');
const {
  calculateBookingPricing,
  estimateEtaMinutes,
  generateBookingCode,
  haversineDistanceKm
} = require('../services/pricingService');
const { AppError, asyncHandler } = require('../utils/errors');

const createBookingSchema = z.object({
  problemId: z.string().min(1),
  problemTitle: z.string().min(1),
  severity: z.enum(['critical', 'urgent', 'standard']).default('urgent'),
  serviceType: z.enum(['mechanic', 'towing', 'fuel', 'lockout']),
  mechanicId: z.string().min(1),
  mechanicName: z.string().min(1).optional(),
  mechanicPhone: z.string().optional(),
  location: z.object({
    latitude: z.number().finite(),
    longitude: z.number().finite(),
    address: z.string().min(1),
    landmark: z.string().optional()
  }),
  vehicle: z.object({
    make: z.string().min(1),
    model: z.string().min(1),
    year: z.string().min(4),
    plateNumber: z.string().min(2),
    fuelType: z.string().min(1)
  }),
  paymentMethod: z.enum(['upi', 'cash', 'card']).default('upi'),
  notifyEmergencyContact: z.boolean().default(true),
  notes: z.string().max(500).optional()
});

const ALLOWED_STATUSES = ['requested', 'assigned', 'en_route', 'arrived', 'completed', 'cancelled'];

const listBookings = asyncHandler(async (req, res) => {
  const list = await store.listBookingsByUser(req.user.sub);
  res.json({ success: true, data: list });
});

const createBooking = asyncHandler(async (req, res) => {
  const parsed = createBookingSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError(400, 'Invalid booking payload.', parsed.error.flatten());
  }
  const mechanic = await store.findMechanicById(parsed.data.mechanicId);
  if (!mechanic) throw new AppError(404, 'Selected mechanic not found.');

  const distanceKm = haversineDistanceKm(
    parsed.data.location.latitude,
    parsed.data.location.longitude,
    mechanic.latitude,
    mechanic.longitude
  );
  const etaMinutes = estimateEtaMinutes(distanceKm);
  const pricing = calculateBookingPricing(mechanic.basePrice, mechanic.perKmPrice, distanceKm);
  const now = new Date().toISOString();
  const bookingCode = generateBookingCode();

  const booking = await store.createBooking({
    bookingCode,
    userId: req.user.sub,
    problemId: parsed.data.problemId,
    problemTitle: parsed.data.problemTitle,
    severity: parsed.data.severity,
    serviceType: mechanic.serviceType,
    mechanicId: mechanic.id,
    mechanicName: mechanic.name,
    mechanicPhone: mechanic.phone,
    location: parsed.data.location,
    vehicle: parsed.data.vehicle,
    ...pricing,
    distanceKm,
    etaMinutes,
    paymentMethod: parsed.data.paymentMethod,
    notifyEmergencyContact: parsed.data.notifyEmergencyContact,
    notes: parsed.data.notes || '',
    status: 'en_route',
    timeline: [
      { status: 'requested', label: 'SOS request submitted', timestamp: now },
      { status: 'assigned', label: `${mechanic.name} assigned`, timestamp: now },
      { status: 'en_route', label: 'Mechanic dispatched', timestamp: now }
    ]
  });

  res.status(201).json({ success: true, data: booking });
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const status = String(req.body?.status || '');
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new AppError(400, 'Unsupported booking status.');
  }
  const booking = await store.findBookingById(req.params.id);
  if (!booking) throw new AppError(404, 'Booking not found.');
  if (String(booking.userId) !== String(req.user.sub) && req.user.role !== 'admin') {
    throw new AppError(403, 'You are not authorized to update this booking.');
  }
  const now = new Date().toISOString();
  const updated = await store.updateBooking(booking.id, {
    status,
    timeline: [
      ...(booking.timeline || []),
      { status, label: req.body?.label || `Status updated to ${status}`, timestamp: now }
    ]
  });
  res.json({ success: true, data: updated });
});

module.exports = { listBookings, createBooking, updateBookingStatus };
