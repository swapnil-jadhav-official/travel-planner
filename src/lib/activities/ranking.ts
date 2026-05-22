import type { DailyForecast } from '@/types/weather';
import type { Activity, ActivityId } from '@/types/activity';
import { SCORE_THRESHOLD } from '@/lib/constants';

// WMO weather code helpers
// 0 = clear, 1-3 = partly cloudy, 45-48 = fog
// 51-67 = drizzle/rain, 71-77 = snow, 80-82 = showers, 85-86 = snow showers, 95+ = storm
const isSnow = (code: number) => (code >= 71 && code <= 77) || code === 85 || code === 86;
const isRain = (code: number) => (code >= 51 && code <= 67) || (code >= 80 && code <= 82);
const isStorm = (code: number) => code >= 95;
const isClear = (code: number) => code <= 3;

function scoreSkiing(day: DailyForecast): { score: number; reason: string } {
  let score = 0;

  if (day.tempMax <= 0) score += 40;
  else if (day.tempMax <= 3) score += 30;
  else if (day.tempMax <= 5) score += 20;
  else if (day.tempMax <= 10) score += 5;

  if (isSnow(day.weatherCode)) score += 40;
  else if (isClear(day.weatherCode) && day.tempMax <= 5) score += 15;

  if (day.windSpeedMax < 20) score += 20;
  else if (day.windSpeedMax < 40) score += 10;

  const final = Math.min(score, 100);

  let reason: string;
  if (final >= 80) reason = 'Perfect — fresh snow and freezing temps';
  else if (final >= 60) reason = 'Good — cold with snowfall expected';
  else if (final >= 40) reason = 'Fair — cold but no fresh snow';
  else if (day.tempMax > 10) reason = 'Poor — too warm for good snow';
  else reason = 'Poor — unfavourable conditions';

  return { score: final, reason };
}

function scoreSurfing(day: DailyForecast): { score: number; reason: string } {
  let score = 0;

  if (day.windSpeedMax >= 10 && day.windSpeedMax <= 30) score += 40;
  else if (day.windSpeedMax > 30 && day.windSpeedMax <= 50) score += 20;
  else if (day.windSpeedMax < 10) score += 10;

  if (day.tempMax >= 20) score += 30;
  else if (day.tempMax >= 15) score += 20;
  else if (day.tempMax >= 10) score += 10;

  if (!isStorm(day.weatherCode) && !isSnow(day.weatherCode)) {
    if (isClear(day.weatherCode)) score += 30;
    else if (day.precipitationSum < 5) score += 20;
    else score += 5;
  }

  const final = Math.min(score, 100);

  let reason: string;
  if (final >= 80) reason = 'Perfect — ideal wind and warm water';
  else if (final >= 60) reason = 'Good — decent surf conditions';
  else if (final >= 40) reason = 'Fair — manageable but not ideal';
  else if (isStorm(day.weatherCode)) reason = 'Poor — storm conditions, unsafe';
  else reason = 'Poor — wind or temperature not suitable';

  return { score: final, reason };
}

function scoreOutdoorSightseeing(day: DailyForecast): { score: number; reason: string } {
  let score = 0;

  if (isClear(day.weatherCode)) score += 40;
  else if (day.weatherCode <= 10) score += 25;
  else if (!isRain(day.weatherCode) && !isStorm(day.weatherCode)) score += 10;

  if (day.tempMax >= 15 && day.tempMax <= 25) score += 35;
  else if (day.tempMax >= 10 && day.tempMax <= 30) score += 20;
  else if (day.tempMax >= 5) score += 10;

  if (day.precipitationSum === 0) score += 25;
  else if (day.precipitationSum < 2) score += 15;
  else if (day.precipitationSum < 5) score += 5;

  const final = Math.min(score, 100);

  let reason: string;
  if (final >= 80) reason = 'Perfect — clear skies and mild temperature';
  else if (final >= 60) reason = 'Good — pleasant conditions for exploring';
  else if (final >= 40) reason = 'Fair — some cloud but manageable';
  else if (isRain(day.weatherCode) || isStorm(day.weatherCode)) reason = 'Poor — rain expected';
  else reason = 'Poor — temperature not ideal for outdoor activity';

  return { score: final, reason };
}

function scoreIndoorSightseeing(day: DailyForecast): { score: number; reason: string } {
  let score = 30; // always a reliable fallback

  if (isStorm(day.weatherCode)) score += 40;
  else if (isRain(day.weatherCode)) score += 30;
  else if (isSnow(day.weatherCode) && day.tempMax < 0) score += 20;
  else if (day.tempMax > 35 || day.tempMax < -10) score += 25;
  else if (day.windSpeedMax > 60) score += 20;

  if (day.precipitationSum > 10) score += 10;

  const final = Math.min(score, 100);

  let reason: string;
  if (isStorm(day.weatherCode)) reason = 'Great — stormy outside, stay in';
  else if (isRain(day.weatherCode)) reason = 'Good — rainy day, ideal for museums';
  else if (final >= 60) reason = 'Good — harsh conditions favour indoor activities';
  else reason = 'Decent fallback — always worth considering';

  return { score: final, reason };
}

const SCORERS: Record<
  ActivityId,
  (day: DailyForecast) => { score: number; reason: string }
> = {
  skiing: scoreSkiing,
  surfing: scoreSurfing,
  'outdoor-sightseeing': scoreOutdoorSightseeing,
  'indoor-sightseeing': scoreIndoorSightseeing,
};

const ACTIVITY_META: Record<ActivityId, { name: string; emoji: string }> = {
  skiing: { name: 'Skiing', emoji: '⛷️' },
  surfing: { name: 'Surfing', emoji: '🏄' },
  'outdoor-sightseeing': { name: 'Outdoor Sightseeing', emoji: '🌿' },
  'indoor-sightseeing': { name: 'Indoor Sightseeing', emoji: '🏛️' },
};

export function rankActivities(day: DailyForecast): Activity[] {
  const ids: ActivityId[] = [
    'skiing',
    'surfing',
    'outdoor-sightseeing',
    'indoor-sightseeing',
  ];

  return ids
    .map((id) => {
      const { score, reason } = SCORERS[id](day);
      return {
        id,
        ...ACTIVITY_META[id],
        score,
        reason,
        suitable: score >= SCORE_THRESHOLD.recommended,
      };
    })
    .sort((a, b) => b.score - a.score);
}
