import { APP_CONFIG } from '@/constants/config';

export interface ApiEnvelope<T> {
  success: boolean;
  data?: T;
  message?: string;
}

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

export interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  token?: string | null;
  timeoutMs?: number;
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = 'GET', body, token, timeoutMs = APP_CONFIG.requestTimeoutMs } = options;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  const headers: Record<string, string> = {
    Accept: 'application/json'
  };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (token && token !== 'demo-offline-token') {
    headers.Authorization = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${APP_CONFIG.apiBaseUrl}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal
    });
    const json = (await res.json().catch(() => ({}))) as ApiEnvelope<T>;
    if (!res.ok || json.success === false) {
      throw new ApiError(res.status, json.message || `Request failed (${res.status})`);
    }
    return json.data as T;
  } finally {
    clearTimeout(timeout);
  }
}

export async function checkApiHealth(): Promise<boolean> {
  try {
    const data = await apiRequest<{ status: string }>('/health', { timeoutMs: 3000 });
    return data?.status === 'ok';
  } catch {
    return false;
  }
}
