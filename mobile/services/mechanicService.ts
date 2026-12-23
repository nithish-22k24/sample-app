import { APP_CONFIG } from '@/constants/config';
import { SEED_MECHANICS } from '@/data/seedData';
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
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
  try {
    const params = new URLSearchParams({
      lat: String(userLocation.latitude),
      lng: String(userLocation.longitude)
    });
    if (serviceType && serviceType !== 'all') {
      params.set('serviceType', serviceType);
    }
    const res = await fetch(`${APP_CONFIG.apiBaseUrl}/mechanics?${params.toString()}`, {
      signal: controller.signal
    });
    if (!res.ok) throw new Error('API unavailable');
    const json = (await res.json()) as { data?: MechanicProvider[] };
    if (Array.isArray(json.data) && json.data.length > 0) {
      return { mechanics: enrichMechanics(json.data, userLocation), fromApi: true };
    }
    throw new Error('Empty API result');
  } catch {
    const filtered =
      serviceType && serviceType !== 'all'
        ? SEED_MECHANICS.filter((m) => m.serviceType === serviceType)
        : SEED_MECHANICS;
    return { mechanics: enrichMechanics(filtered, userLocation), fromApi: false };
  } finally {
    clearTimeout(timeout);
  }
}
