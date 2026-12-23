import { SEED_DIY_GUIDES } from '@/data/seedData';
import { apiRequest } from '@/services/apiClient';
import type { DiyGuide } from '@/types';

export async function fetchDiyGuides(): Promise<{ guides: DiyGuide[]; fromApi: boolean }> {
  try {
    const data = await apiRequest<DiyGuide[]>('/diy-guides');
    if (Array.isArray(data) && data.length > 0) {
      return { guides: data, fromApi: true };
    }
    return { guides: SEED_DIY_GUIDES, fromApi: false };
  } catch {
    return { guides: SEED_DIY_GUIDES, fromApi: false };
  }
}
