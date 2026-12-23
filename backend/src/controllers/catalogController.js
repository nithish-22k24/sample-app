const store = require('../repositories/memoryStore');
const {
  calculateBookingPricing,
  estimateEtaMinutes,
  haversineDistanceKm
} = require('../services/pricingService');
const { AppError, asyncHandler } = require('../utils/errors');

const getProblems = asyncHandler(async (_req, res) => {
  const problems = await store.listProblems();
  res.json({ success: true, data: problems });
});

const getDiyGuides = asyncHandler(async (_req, res) => {
  const guides = await store.listDiyGuides();
  res.json({ success: true, data: guides });
});

const getMechanics = asyncHandler(async (req, res) => {
  const serviceType = req.query.serviceType ? String(req.query.serviceType) : undefined;
  const lat = req.query.lat !== undefined ? Number(req.query.lat) : 11.0168;
  const lng = req.query.lng !== undefined ? Number(req.query.lng) : 76.9558;
  const mechanics = await store.listMechanics(serviceType);
  const enriched = mechanics
    .map((m) => {
      const distanceKm = haversineDistanceKm(lat, lng, m.latitude, m.longitude);
      const etaMinutes = estimateEtaMinutes(distanceKm);
      const pricing = calculateBookingPricing(m.basePrice, m.perKmPrice, distanceKm);
      return { ...m, distanceKm, etaMinutes, fixedTotalPrice: pricing.totalPrice };
    })
    .sort((a, b) => a.etaMinutes - b.etaMinutes);
  res.json({ success: true, data: enriched });
});

const getMechanicById = asyncHandler(async (req, res) => {
  const mechanic = await store.findMechanicById(req.params.id);
  if (!mechanic) throw new AppError(404, 'Mechanic provider not found.');
  res.json({ success: true, data: mechanic });
});

module.exports = { getProblems, getDiyGuides, getMechanics, getMechanicById };
