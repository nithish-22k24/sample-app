const mongoose = require('mongoose');

const timelineEventSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: ['requested', 'assigned', 'en_route', 'arrived', 'completed', 'cancelled'],
      required: true
    },
    label: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    bookingCode: { type: String, required: true, unique: true, index: true },
    userId: { type: mongoose.Schema.Types.Mixed, required: true, index: true },
    problemId: { type: String, required: true },
    problemTitle: { type: String, required: true },
    severity: { type: String, enum: ['critical', 'urgent', 'standard'], default: 'urgent' },
    serviceType: { type: String, enum: ['mechanic', 'towing', 'fuel', 'lockout'], required: true },
    mechanicId: { type: String, required: true },
    mechanicName: { type: String, required: true },
    mechanicPhone: { type: String, required: true },
    location: {
      latitude: { type: Number, required: true },
      longitude: { type: Number, required: true },
      address: { type: String, required: true },
      landmark: { type: String, default: '' }
    },
    vehicle: {
      make: { type: String, required: true },
      model: { type: String, required: true },
      year: { type: String, required: true },
      plateNumber: { type: String, required: true },
      fuelType: { type: String, required: true }
    },
    basePrice: { type: Number, required: true, min: 0 },
    distanceFee: { type: Number, required: true, min: 0 },
    platformFee: { type: Number, required: true, min: 0 },
    totalPrice: { type: Number, required: true, min: 0 },
    distanceKm: { type: Number, required: true, min: 0 },
    etaMinutes: { type: Number, required: true, min: 1 },
    paymentMethod: { type: String, enum: ['upi', 'cash', 'card'], default: 'upi' },
    notifyEmergencyContact: { type: Boolean, default: true },
    notes: { type: String, default: '', maxlength: 500 },
    status: {
      type: String,
      enum: ['requested', 'assigned', 'en_route', 'arrived', 'completed', 'cancelled'],
      default: 'en_route',
      index: true
    },
    timeline: [timelineEventSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.models.Booking || mongoose.model('Booking', bookingSchema);
