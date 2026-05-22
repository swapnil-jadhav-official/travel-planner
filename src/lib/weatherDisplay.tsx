import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  Snowflake,
  CloudLightning,
  HelpCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { WeatherCode } from '@/types/weather';

interface WeatherMeta {
  Icon: LucideIcon;
  label: string;
  colour: string; // Tailwind text-* class
}

/**
 * WMO weather code -> display metadata.
 * Codes follow https://open-meteo.com/en/docs (search for "weather_code").
 */
const WEATHER_META: Record<number, WeatherMeta> = {
  0:  { Icon: Sun,            label: 'Clear sky',           colour: 'text-amber-500' },
  1:  { Icon: Sun,            label: 'Mainly clear',        colour: 'text-amber-500' },
  2:  { Icon: CloudSun,       label: 'Partly cloudy',       colour: 'text-amber-400' },
  3:  { Icon: Cloud,          label: 'Overcast',            colour: 'text-slate-500' },
  45: { Icon: CloudFog,       label: 'Fog',                 colour: 'text-slate-400' },
  48: { Icon: CloudFog,       label: 'Icy fog',             colour: 'text-slate-400' },
  51: { Icon: CloudDrizzle,   label: 'Light drizzle',       colour: 'text-sky-500' },
  53: { Icon: CloudDrizzle,   label: 'Drizzle',             colour: 'text-sky-500' },
  55: { Icon: CloudRain,      label: 'Heavy drizzle',       colour: 'text-sky-600' },
  61: { Icon: CloudRain,      label: 'Light rain',          colour: 'text-sky-500' },
  63: { Icon: CloudRain,      label: 'Rain',                colour: 'text-sky-600' },
  65: { Icon: CloudRain,      label: 'Heavy rain',          colour: 'text-sky-700' },
  71: { Icon: CloudSnow,      label: 'Light snow',          colour: 'text-sky-300' },
  73: { Icon: CloudSnow,      label: 'Snow',                colour: 'text-sky-300' },
  75: { Icon: CloudSnow,      label: 'Heavy snow',          colour: 'text-sky-400' },
  77: { Icon: Snowflake,      label: 'Snow grains',         colour: 'text-sky-300' },
  80: { Icon: CloudRain,      label: 'Rain showers',        colour: 'text-sky-500' },
  81: { Icon: CloudRain,      label: 'Heavy showers',       colour: 'text-sky-600' },
  82: { Icon: CloudLightning, label: 'Violent showers',     colour: 'text-indigo-600' },
  85: { Icon: CloudSnow,      label: 'Snow showers',        colour: 'text-sky-300' },
  86: { Icon: CloudSnow,      label: 'Heavy snow showers',  colour: 'text-sky-400' },
  95: { Icon: CloudLightning, label: 'Thunderstorm',        colour: 'text-indigo-600' },
  96: { Icon: CloudLightning, label: 'Thunderstorm w/ hail', colour: 'text-indigo-700' },
  99: { Icon: CloudLightning, label: 'Severe thunderstorm', colour: 'text-indigo-700' },
};

const SORTED_KEYS = Object.keys(WEATHER_META)
  .map(Number)
  .sort((a, b) => b - a);

export function getWeatherMeta(code: WeatherCode): WeatherMeta {
  if (WEATHER_META[code]) return WEATHER_META[code];
  // Fallback: find the nearest defined code at or below the requested one
  const match = SORTED_KEYS.find((k) => k <= code);
  return match
    ? WEATHER_META[match]
    : { Icon: HelpCircle, label: 'Unknown', colour: 'text-gray-400' };
}
