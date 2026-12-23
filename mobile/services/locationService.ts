import * as Location from 'expo-location';
import { APP_CONFIG } from '@/constants/config';
import type { GeoLocation } from '@/types';

export const PRESET_LOCATIONS: GeoLocation[] = [
  {
    latitude: 11.0168,
    longitude: 76.9558,
    address: 'Avinashi Road, Peelamedu, Coimbatore',
    landmark: 'Near Peelamedu Signal',
    source: 'preset',
    updatedAt: new Date().toISOString()
  },
  {
    latitude: 11.0283,
    longitude: 76.9966,
    address: 'KMCH Bypass Junction, Coimbatore',
    landmark: 'Opposite Service Lane',
    source: 'preset',
    updatedAt: new Date().toISOString()
  },
  {
    latitude: 11.0018,
    longitude: 76.9628,
    address: 'Gandhipuram Town Hall Corridor',
    landmark: 'Near Central Bus Stand',
    source: 'preset',
    updatedAt: new Date().toISOString()
  }
];

export function getDefaultLocation(): GeoLocation {
  return {
    latitude: APP_CONFIG.defaultCoordinates.latitude,
    longitude: APP_CONFIG.defaultCoordinates.longitude,
    address: APP_CONFIG.defaultCoordinates.address,
    landmark: APP_CONFIG.defaultCoordinates.landmark,
    source: 'preset',
    updatedAt: new Date().toISOString()
  };
}

export async function fetchCurrentGpsLocation(): Promise<{ location?: GeoLocation; error?: string }> {
  try {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (permission.status !== 'granted') {
      return { error: 'Location permission denied. Choose a landmark or preset location below.' };
    }

    const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    let address = `${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)}`;

    try {
      const places = await Location.reverseGeocodeAsync({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude
      });
      if (places.length > 0) {
        const p = places[0];
        const parts = [p.name, p.street, p.district, p.city, p.region].filter(Boolean);
        if (parts.length > 0) address = parts.slice(0, 3).join(', ');
      }
    } catch {
      // Fall back to coordinate label when reverse geocoding is offline
    }

    return {
      location: {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        address,
        accuracyMeters: pos.coords.accuracy ?? undefined,
        source: 'gps',
        updatedAt: new Date().toISOString()
      }
    };
  } catch {
    return { error: 'GPS unavailable right now. Using saved or manual pickup location.' };
  }
}
