function haversineDistanceKm(lat1, lon1, lat2, lon2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

function estimateEtaMinutes(distanceKm, avgSpeedKmph = 28) {
  if (!Number.isFinite(distanceKm) || distanceKm <= 0) return 5;
  return Math.max(5, Math.round((distanceKm / avgSpeedKmph) * 60 + 4));
}

function calculateBookingPricing(basePrice, perKmPrice, distanceKm, platformFee = 29) {
  const safeDistance = Math.max(0, Number.isFinite(distanceKm) ? distanceKm : 0);
  const distanceFee = Math.round(safeDistance * Math.max(0, perKmPrice));
  const totalPrice = Math.round(Math.max(0, basePrice) + distanceFee + platformFee);
  return { basePrice, distanceFee, platformFee, totalPrice };
}

function generateBookingCode() {
  return `BB${Math.floor(1000 + Math.random() * 9000)}`;
}

module.exports = {
  haversineDistanceKm,
  estimateEtaMinutes,
  calculateBookingPricing,
  generateBookingCode
};
