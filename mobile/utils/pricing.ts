export interface PriceBreakdown {
  basePrice: number;
  distanceFee: number;
  platformFee: number;
  totalPrice: number;
}

export function calculatePriceBreakdown(
  basePrice: number,
  perKmPrice: number,
  distanceKm: number,
  platformFee = 29
): PriceBreakdown {
  const safeDistance = Math.max(0, Number.isFinite(distanceKm) ? distanceKm : 0);
  const safeBase = Math.max(0, basePrice);
  const distanceFee = Math.round(safeDistance * Math.max(0, perKmPrice));
  const totalPrice = Math.round(safeBase + distanceFee + platformFee);
  return { basePrice: safeBase, distanceFee, platformFee, totalPrice };
}

export function formatCurrency(amount: number, symbol = '₹'): string {
  return `${symbol}${Math.round(amount).toLocaleString('en-IN')}`;
}
