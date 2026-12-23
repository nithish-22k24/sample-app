import { apiRequest } from '@/services/apiClient';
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

export async function loginRequest(email: string, password: string): Promise<AuthResponse> {
  try {
    const data = await apiRequest<{ token: string; user: UserProfile }>('/auth/login', {
      method: 'POST',
      body: { email, password }
    });
    return { token: data.token, user: data.user };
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
    const data = await apiRequest<{ token: string; user: UserProfile }>('/auth/register', {
      method: 'POST',
      body: { name, email, phone, password }
    });
    return { token: data.token, user: data.user };
  } catch (err) {
    if (err instanceof Error && !err.message.toLowerCase().includes('exists')) {
      return { token: 'demo-offline-token', user: createDemoUser(email, name, phone), offlineDemo: true };
    }
    throw err;
  }
}
