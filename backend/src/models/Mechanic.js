const mongoose = require('mongoose');

const mechanicSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    serviceType: { type: String, enum: ['mechanic', 'towing', 'fuel', 'lockout'], required: true, index: true },
    specialties: [{ type: String }],
    rating: { type: Number, min: 0, max: 5, default: 4.5 },
    reviewCount: { type: Number, min: 0, default: 0 },
    phone: { type: String, required: true },
    latitude: { type: Number, required: true },
    longitude: { type: Number, required: true },
    geoPoint: {
      type: { type: String, enum: ['Point'], default: 'Point' },
      coordinates: { type: [Number], required: true } // [lng, lat]
    },
    basePrice: { type: Number, required: true, min: 0 },
    perKmPrice: { type: Number, required: true, min: 0 },
    verified: { type: Boolean, default: false },
    available: { type: Boolean, default: true }
  },
  { timestamps: true }
);

mechanicSchema.index({ geoPoint: '2dsphere' });

module.exports = mongoose.models.Mechanic || mongoose.model('Mechanic', mechanicSchema);
