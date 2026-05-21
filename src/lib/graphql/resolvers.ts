import { searchCities } from '@/lib/api/geocoding';
import { fetchForecast } from '@/lib/api/weather';
import type { Forecast } from '@/types/weather';
import type { City } from '@/types/city';

export const rootResolver = {
  searchCities: ({
    query,
    count,
  }: {
    query: string;
    count?: number;
  }): Promise<City[]> => searchCities(query, count),

  forecast: ({
    latitude,
    longitude,
    cityName,
  }: {
    latitude: number;
    longitude: number;
    cityName: string;
  }): Promise<Forecast> => fetchForecast(latitude, longitude, cityName),
};
