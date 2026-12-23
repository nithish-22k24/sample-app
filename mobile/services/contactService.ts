import { APP_CONFIG } from '@/constants/config';
import type { EmergencyContact } from '@/types';

export async function syncContactCreate(
  contact: EmergencyContact,
  token: string | null
): Promise<EmergencyContact> {
  if (!token || token === 'demo-offline-token') return contact;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
  try {
    const res = await fetch(`${APP_CONFIG.apiBaseUrl}/contacts`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(contact),
      signal: controller.signal
    });
    if (!res.ok) return contact;
    const json = (await res.json()) as { data?: EmergencyContact };
    return json.data || contact;
  } catch {
    return contact;
  } finally {
    clearTimeout(timeout);
  }
}

export async function syncContactDelete(contactId: string, token: string | null): Promise<void> {
  if (!token || token === 'demo-offline-token') return;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), APP_CONFIG.requestTimeoutMs);
  try {
    await fetch(`${APP_CONFIG.apiBaseUrl}/contacts/${contactId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal
    });
  } catch {
    // Offline fallback retains local removal
  } finally {
    clearTimeout(timeout);
  }
}
