import type { Forecast, OpenMeteoWeatherResponse } from '@/types/weather';
import {
  WEATHER_API_URL,
  WEATHER_DAILY_PARAMS,
  WEATHER_DEFAULTS,
} from '@/lib/constants';

export async function fetchForecast(
  latitude: number,
  longitude: number,
  cityName: string,
): Promise<Forecast> {
  const url = new URL(WEATHER_API_URL);
  url.searchParams.set('latitude', String(latitude));
  url.searchParams.set('longitude', String(longitude));
  url.searchParams.set('daily', WEATHER_DAILY_PARAMS);
  url.searchParams.set('timezone', WEATHER_DEFAULTS.timezone);
  url.searchParams.set('forecast_days', String(WEATHER_DEFAULTS.forecastDays));

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const raw: OpenMeteoWeatherResponse = await response.json();

  return {
    city: cityName,
    latitude: raw.latitude,
    longitude: raw.longitude,
    daily: raw.daily.time.map((date, i) => ({
      date,
      weatherCode: raw.daily.weather_code[i],
      tempMax: raw.daily.temperature_2m_max[i],
      tempMin: raw.daily.temperature_2m_min[i],
      precipitationSum: raw.daily.precipitation_sum[i],
      windSpeedMax: raw.daily.wind_speed_10m_max[i],
      precipitationProbabilityMax: raw.daily.precipitation_probability_max[i],
    })),
  };
}
