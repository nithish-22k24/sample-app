import { apiRequest } from '@/services/apiClient';
import type { EmergencyContact } from '@/types';

export async function syncContactCreate(
  contact: EmergencyContact,
  token: string | null
): Promise<EmergencyContact> {
  if (!token || token === 'demo-offline-token') return contact;
  try {
    const data = await apiRequest<EmergencyContact>('/contacts', {
      method: 'POST',
      token,
      body: contact
    });
    return data || contact;
  } catch {
    return contact;
  }
}

export async function syncContactDelete(contactId: string, token: string | null): Promise<void> {
  if (!token || token === 'demo-offline-token') return;
  try {
    await apiRequest(`/contacts/${contactId}`, { method: 'DELETE', token });
  } catch {
    // Offline fallback retains local removal
  }
}
