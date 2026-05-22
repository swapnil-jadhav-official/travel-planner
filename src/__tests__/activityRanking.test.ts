import { rankActivities } from '@/lib/activities/ranking';
import type { DailyForecast } from '@/types/weather';

function makeForecast(overrides: Partial<DailyForecast> = {}): DailyForecast {
  return {
    date: '2026-05-22',
    weatherCode: 0,
    tempMax: 20,
    tempMin: 10,
    precipitationSum: 0,
    windSpeedMax: 15,
    precipitationProbabilityMax: 0,
    ...overrides,
  };
}

describe('rankActivities', () => {
  it('returns all four activities', () => {
    const activities = rankActivities(makeForecast());
    expect(activities).toHaveLength(4);
    expect(activities.map((a) => a.id).sort()).toEqual([
      'indoor-sightseeing',
      'outdoor-sightseeing',
      'skiing',
      'surfing',
    ]);
  });

  it('sorts activities by score descending', () => {
    const activities = rankActivities(makeForecast());
    for (let i = 1; i < activities.length; i++) {
      expect(activities[i - 1].score).toBeGreaterThanOrEqual(activities[i].score);
    }
  });

  it('ranks skiing highest for cold snowy weather', () => {
    const activities = rankActivities(
      makeForecast({
        tempMax: -5,
        tempMin: -10,
        weatherCode: 75, // heavy snow
        windSpeedMax: 10,
      }),
    );
    expect(activities[0].id).toBe('skiing');
    expect(activities[0].score).toBeGreaterThanOrEqual(80);
  });

  it('ranks outdoor sightseeing highest for clear mild weather', () => {
    const activities = rankActivities(
      makeForecast({
        tempMax: 22,
        tempMin: 15,
        weatherCode: 0, // clear sky
        precipitationSum: 0,
        windSpeedMax: 8,
      }),
    );
    expect(activities[0].id).toBe('outdoor-sightseeing');
    expect(activities[0].score).toBeGreaterThanOrEqual(80);
  });

  it('ranks surfing highly with moderate wind and warm temp', () => {
    const activities = rankActivities(
      makeForecast({
        tempMax: 24,
        tempMin: 18,
        weatherCode: 1,
        windSpeedMax: 20,
        precipitationSum: 0,
      }),
    );
    const surfing = activities.find((a) => a.id === 'surfing')!;
    expect(surfing.score).toBeGreaterThanOrEqual(70);
    expect(surfing.suitable).toBe(true);
  });

  it('ranks indoor sightseeing highest during a thunderstorm', () => {
    const activities = rankActivities(
      makeForecast({
        tempMax: 18,
        weatherCode: 95, // thunderstorm
        precipitationSum: 25,
        windSpeedMax: 50,
      }),
    );
    expect(activities[0].id).toBe('indoor-sightseeing');
  });

  it('marks low scores as not suitable', () => {
    const activities = rankActivities(
      makeForecast({
        tempMax: 30,
        tempMin: 25,
        weatherCode: 0,
        windSpeedMax: 5,
      }),
    );
    const skiing = activities.find((a) => a.id === 'skiing')!;
    expect(skiing.score).toBeLessThan(50);
    expect(skiing.suitable).toBe(false);
  });

  it('provides a human-readable reason for every activity', () => {
    const activities = rankActivities(makeForecast());
    activities.forEach((a) => {
      expect(a.reason).toBeTruthy();
      expect(typeof a.reason).toBe('string');
    });
  });

  it('always keeps score within 0-100 bounds', () => {
    const extremeForecasts: DailyForecast[] = [
      makeForecast({ tempMax: -30, weatherCode: 75 }),
      makeForecast({ tempMax: 45, weatherCode: 0 }),
      makeForecast({ tempMax: 15, weatherCode: 95, windSpeedMax: 100, precipitationSum: 50 }),
    ];
    extremeForecasts.forEach((f) => {
      rankActivities(f).forEach((a) => {
        expect(a.score).toBeGreaterThanOrEqual(0);
        expect(a.score).toBeLessThanOrEqual(100);
      });
    });
  });
});
