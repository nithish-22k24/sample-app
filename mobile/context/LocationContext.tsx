import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { STORAGE_KEYS } from '@/constants/config';
import { fetchCurrentGpsLocation, getDefaultLocation } from '@/services/locationService';
import { readJson, writeJson } from '@/services/storage';
import type { GeoLocation } from '@/types';

interface LocationContextValue {
  location: GeoLocation;
  loading: boolean;
  error: string | null;
  refreshGps: () => Promise<void>;
  setManualLocation: (address: string, landmark?: string, latitude?: number, longitude?: number) => Promise<void>;
  selectPresetLocation: (preset: GeoLocation) => Promise<void>;
}

const LocationContext = createContext<LocationContextValue | undefined>(undefined);

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useState<GeoLocation>(getDefaultLocation());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    readJson<GeoLocation | null>(STORAGE_KEYS.selectedLocation, null).then((saved) => {
      if (active && saved?.address) {
        setLocation(saved);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const persist = async (next: GeoLocation) => {
    setLocation(next);
    await writeJson(STORAGE_KEYS.selectedLocation, next);
  };

  const refreshGps = async () => {
    setLoading(true);
    setError(null);
    const result = await fetchCurrentGpsLocation();
    if (result.location) {
      await persist(result.location);
    } else {
      setError(result.error || 'Could not fetch GPS coordinates.');
    }
    setLoading(false);
  };

  const setManualLocation = async (
    address: string,
    landmark?: string,
    latitude = location.latitude,
    longitude = location.longitude
  ) => {
    setError(null);
    await persist({
      latitude,
      longitude,
      address: address.trim() || location.address,
      landmark: landmark?.trim(),
      source: 'manual',
      updatedAt: new Date().toISOString()
    });
  };

  const selectPresetLocation = async (preset: GeoLocation) => {
    setError(null);
    await persist({ ...preset, updatedAt: new Date().toISOString() });
  };

  const value = useMemo<LocationContextValue>(
    () => ({ location, loading, error, refreshGps, setManualLocation, selectPresetLocation }),
    [location, loading, error]
  );

  return <LocationContext.Provider value={value}>{children}</LocationContext.Provider>;
}

export function useLocationContext() {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error('useLocationContext must be used inside LocationProvider');
  return ctx;
}
