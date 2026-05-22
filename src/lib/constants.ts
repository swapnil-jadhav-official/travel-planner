export const GEOCODING_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
export const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const GEOCODING_DEFAULTS = {
  count: 8,
  language: 'en',
  format: 'json',
} as const;

export const WEATHER_DAILY_PARAMS = [
  'weather_code',
  'temperature_2m_max',
  'temperature_2m_min',
  'precipitation_sum',
  'wind_speed_10m_max',
  'precipitation_probability_max',
].join(',');

export const WEATHER_DEFAULTS = {
  forecastDays: 7,
  timezone: 'auto',
} as const;

export const QUERY_KEYS = {
  cities: 'cities',
  forecast: 'forecast',
} as const;

export const STALE_TIME = {
  cities: 5 * 60 * 1000,    // 5 minutes — city names rarely change
  forecast: 30 * 60 * 1000, // 30 minutes — weather updates hourly at most
} as const;

export const DEBOUNCE_DELAY = 300; // ms

export const MIN_SEARCH_LENGTH = 2;

// Score thresholds used by the ranking + UI to classify suitability.
export const SCORE_THRESHOLD = {
  recommended: 50, // suitable=true, "Recommended" badge, yellow bar
  excellent: 70,   // green badge + bar
} as const;

export const FORECAST_DAYS = 7;
