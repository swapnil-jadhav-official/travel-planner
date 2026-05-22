import type { City, GeocodingResponse } from '@/types/city';
import {
  GEOCODING_API_URL,
  GEOCODING_DEFAULTS,
} from '@/lib/constants';

export async function searchCities(
  query: string,
  count: number = GEOCODING_DEFAULTS.count,
): Promise<City[]> {
  if (!query.trim()) return [];

  const url = new URL(GEOCODING_API_URL);
  url.searchParams.set('name', query.trim());
  url.searchParams.set('count', String(count));
  url.searchParams.set('language', GEOCODING_DEFAULTS.language);
  url.searchParams.set('format', GEOCODING_DEFAULTS.format);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Geocoding API error: ${response.status}`);
  }

  const data: GeocodingResponse = await response.json();
  return data.results ?? [];
}
