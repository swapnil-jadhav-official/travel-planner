// Open-Meteo weather codes — tells us what the sky looks like
// 0 = clear, 1-3 = partly cloudy, 45-48 = fog,
// 51-57 = drizzle, 61-67 = rain, 71-77 = snow,
// 80-82 = rain showers, 85-86 = snow showers, 95+ = thunderstorm
export type WeatherCode = number;

export interface DailyForecast {
  date: string;
  weatherCode: WeatherCode;
  tempMax: number;
  tempMin: number;
  precipitationSum: number;      // mm
  windSpeedMax: number;          // km/h
  precipitationProbabilityMax: number; // %
}

export interface Forecast {
  city: string;
  latitude: number;
  longitude: number;
  daily: DailyForecast[];
}

// Raw shape returned directly by Open-Meteo REST API
export interface OpenMeteoWeatherResponse {
  latitude: number;
  longitude: number;
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
    wind_speed_10m_max: number[];
    precipitation_probability_max: number[];
  };
}
