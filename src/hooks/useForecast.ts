'use client';

import { useQuery } from '@tanstack/react-query';
import gql from 'graphql-tag';
import { gqlClient } from '@/lib/graphql/client';
import { QUERY_KEYS, STALE_TIME } from '@/lib/constants';
import type { City } from '@/types/city';
import type { Forecast } from '@/types/weather';

const FORECAST_QUERY = gql`
  query Forecast($latitude: Float!, $longitude: Float!, $cityName: String!) {
    forecast(latitude: $latitude, longitude: $longitude, cityName: $cityName) {
      city
      latitude
      longitude
      daily {
        date
        weatherCode
        tempMax
        tempMin
        precipitationSum
        windSpeedMax
        precipitationProbabilityMax
      }
    }
  }
`;

interface ForecastData {
  forecast: Forecast;
}

export function useForecast(city: City | null) {
  return useQuery({
    queryKey: [QUERY_KEYS.forecast, city?.id],
    queryFn: () =>
      gqlClient.query<ForecastData>(FORECAST_QUERY, {
        latitude: city!.latitude,
        longitude: city!.longitude,
        cityName: city!.name,
      }),
    enabled: city !== null,
    staleTime: STALE_TIME.forecast,
    select: (data) => data.forecast,
  });
}
