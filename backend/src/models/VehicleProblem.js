const mongoose = require('mongoose');

const vehicleProblemSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    serviceType: { type: String, enum: ['mechanic', 'towing', 'fuel', 'lockout'], required: true },
    icon: { type: String, default: 'construct-outline' },
    estimateMin: { type: Number, required: true, min: 0 },
    estimateMax: { type: Number, required: true, min: 0 },
    defaultSeverity: { type: String, enum: ['critical', 'urgent', 'standard'], default: 'urgent' }
  },
  { timestamps: true }
);

module.exports = mongoose.models.VehicleProblem || mongoose.model('VehicleProblem', vehicleProblemSchema);
