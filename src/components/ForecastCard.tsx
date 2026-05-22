'use client';

import type { DailyForecast } from '@/types/weather';
import { MESSAGES } from '@/lib/messages';

const WEATHER_LABELS: Record<number, { emoji: string; label: string }> = {
  0: { emoji: '☀️', label: 'Clear sky' },
  1: { emoji: '🌤️', label: 'Mainly clear' },
  2: { emoji: '⛅', label: 'Partly cloudy' },
  3: { emoji: '☁️', label: 'Overcast' },
  45: { emoji: '🌫️', label: 'Fog' },
  48: { emoji: '🌫️', label: 'Icy fog' },
  51: { emoji: '🌦️', label: 'Light drizzle' },
  53: { emoji: '🌦️', label: 'Drizzle' },
  55: { emoji: '🌧️', label: 'Heavy drizzle' },
  61: { emoji: '🌧️', label: 'Light rain' },
  63: { emoji: '🌧️', label: 'Rain' },
  65: { emoji: '🌧️', label: 'Heavy rain' },
  71: { emoji: '❄️', label: 'Light snow' },
  73: { emoji: '❄️', label: 'Snow' },
  75: { emoji: '❄️', label: 'Heavy snow' },
  77: { emoji: '🌨️', label: 'Snow grains' },
  80: { emoji: '🌦️', label: 'Rain showers' },
  81: { emoji: '🌧️', label: 'Heavy showers' },
  82: { emoji: '⛈️', label: 'Violent showers' },
  85: { emoji: '🌨️', label: 'Snow showers' },
  86: { emoji: '🌨️', label: 'Heavy snow showers' },
  95: { emoji: '⛈️', label: 'Thunderstorm' },
  96: { emoji: '⛈️', label: 'Thunderstorm w/ hail' },
  99: { emoji: '⛈️', label: 'Severe thunderstorm' },
};

function getWeatherMeta(code: number) {
  if (WEATHER_LABELS[code]) return WEATHER_LABELS[code];
  // Fallback for unmapped codes — find nearest lower key
  const keys = Object.keys(WEATHER_LABELS).map(Number).sort((a, b) => b - a);
  const match = keys.find((k) => k <= code);
  return match ? WEATHER_LABELS[match] : { emoji: '🌡️', label: 'Unknown' };
}

function formatDate(dateStr: string): { day: string; date: string } {
  const d = new Date(dateStr + 'T00:00:00');
  return {
    day: d.toLocaleDateString('en-GB', { weekday: 'short' }),
    date: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }),
  };
}

interface ForecastCardProps {
  forecast: DailyForecast;
  isToday?: boolean;
}

export default function ForecastCard({ forecast, isToday = false }: ForecastCardProps) {
  const { emoji, label } = getWeatherMeta(forecast.weatherCode);
  const { day, date } = formatDate(forecast.date);

  return (
    <article
      aria-label={`Forecast for ${day} ${date}`}
      className={`flex flex-col items-center gap-2 rounded-xl border p-3 text-center transition-shadow hover:shadow-md ${
        isToday
          ? 'border-blue-300 bg-blue-50 shadow-sm'
          : 'border-gray-200 bg-white'
      }`}
    >
      <div className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {isToday ? MESSAGES.forecast.today : day}
      </div>
      <div className="text-xs text-gray-400">{date}</div>

      <span className="text-3xl" role="img" aria-label={label}>
        {emoji}
      </span>
      <div className="text-xs text-gray-500">{label}</div>

      <div className="flex items-baseline gap-1">
        <span className="text-sm font-bold text-gray-900">
          {Math.round(forecast.tempMax)}°
        </span>
        <span className="text-xs text-gray-400">
          / {Math.round(forecast.tempMin)}°
        </span>
      </div>

      <div className="flex flex-col gap-1 text-xs text-gray-500">
        <span title="Wind speed">💨 {Math.round(forecast.windSpeedMax)} km/h</span>
        {forecast.precipitationSum > 0 && (
          <span title="Precipitation">💧 {forecast.precipitationSum.toFixed(1)} mm</span>
        )}
        {forecast.precipitationProbabilityMax > 0 && (
          <span title="Rain probability">🌂 {forecast.precipitationProbabilityMax}%</span>
        )}
      </div>
    </article>
  );
}
