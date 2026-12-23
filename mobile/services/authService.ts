import { APP_CONFIG } from '@/constants/config';
import type { UserProfile, VehicleProfile } from '@/types';

export interface AuthResponse {
  token: string;
  user: UserProfile;
  offlineDemo?: boolean;
}

export const DEFAULT_VEHICLE: VehicleProfile = {
  make: 'Hyundai',
  model: 'i20 Sportz',
  year: '2022',
  plateNumber: 'TN 38 AB 4521',
  fuelType: 'Petrol'
};

export function createDemoUser(email: string, name = 'Nithish Kumar', phone = '+91 98765 43210'): UserProfile {
  return {
    id: 'demo-user-01',
    name: name.trim() || 'Driver',
    email: email.trim().toLowerCase(),
    phone,
    role: 'user',
    vehicle: DEFAULT_VEHICLE,
    isDemo: true
  };
}

async function postAuth(path: string, body: Record<string, unknown>): Promise<AuthResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
  try {
    const res = await fetch(`${APP_CONFIG.apiBaseUrl}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal
    });
    const json = (await res.json()) as {
      success?: boolean;
      message?: string;
      data?: { token: string; user: UserProfile };
    };
    if (!res.ok || !json.data?.token) {
      throw new Error(json.message || 'Authentication failed.');
    }
    return { token: json.data.token, user: json.data.user };
  } finally {
    clearTimeout(timeout);
  }
}

export async function loginRequest(email: string, password: string): Promise<AuthResponse> {
  try {
    return await postAuth('/auth/login', { email, password });
  } catch (err) {
    if (err instanceof Error && !err.message.toLowerCase().includes('invalid')) {
      return { token: 'demo-offline-token', user: createDemoUser(email), offlineDemo: true };
    }
    throw err;
  }
}

export async function registerRequest(
  name: string,
  email: string,
  phone: string,
  password: string
): Promise<AuthResponse> {
  try {
    return await postAuth('/auth/register', { name, email, phone, password });
  } catch (err) {
    if (err instanceof Error && !err.message.toLowerCase().includes('exists')) {
      return { token: 'demo-offline-token', user: createDemoUser(email, name, phone), offlineDemo: true };
    }
    throw err;
  }
}
