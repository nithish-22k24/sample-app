const mongoose = require('mongoose');

const stepSchema = new mongoose.Schema(
  {
    stepNumber: { type: Number, required: true },
    title: { type: String, required: true },
    instruction: { type: String, required: true },
    warning: { type: String }
  },
  { _id: false }
);

const diyGuideSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Moderate', 'Caution'], default: 'Easy' },
    durationMinutes: { type: Number, required: true, min: 1 },
    safetyWarning: { type: String, required: true },
    toolsRequired: [{ type: String }],
    steps: [stepSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.models.DiyGuide || mongoose.model('DiyGuide', diyGuideSchema);
