import { SEED_MECHANICS } from '@/data/seedData';
import { apiRequest } from '@/services/apiClient';
import { estimateEtaMinutes, haversineDistanceKm } from '@/utils/geo';
import type { GeoLocation, MechanicProvider, ServiceType } from '@/types';

export function enrichMechanics(
  list: MechanicProvider[],
  userLocation: GeoLocation
): MechanicProvider[] {
  return list.map((m) => {
    const distanceKm = haversineDistanceKm(
      userLocation.latitude,
      userLocation.longitude,
      m.latitude,
      m.longitude
    );
    const etaMinutes = m.responseTimeMin ?? estimateEtaMinutes(distanceKm);
    const fixedTotalPrice = Math.round(m.basePrice + distanceKm * m.perKmPrice);
    return { ...m, distanceKm, etaMinutes, fixedTotalPrice };
  });
}

export async function fetchNearbyMechanics(
  userLocation: GeoLocation,
  serviceType?: ServiceType | 'all'
): Promise<{ mechanics: MechanicProvider[]; fromApi: boolean }> {
  try {
    const params = new URLSearchParams({
      lat: String(userLocation.latitude),
      lng: String(userLocation.longitude)
    });
    if (serviceType && serviceType !== 'all') {
      params.set('serviceType', serviceType);
    }
    const data = await apiRequest<MechanicProvider[]>(`/mechanics?${params.toString()}`);
    if (Array.isArray(data) && data.length > 0) {
      return { mechanics: enrichMechanics(data, userLocation), fromApi: true };
    }
    throw new Error('Empty API result');
  } catch {
    const filtered =
      serviceType && serviceType !== 'all'
        ? SEED_MECHANICS.filter((m) => m.serviceType === serviceType)
        : SEED_MECHANICS;
    return { mechanics: enrichMechanics(filtered, userLocation), fromApi: false };
  }
}
