import { fetchForecast } from '@/lib/api/weather';

const mockApiResponse = {
  latitude: 51.5,
  longitude: -0.12,
  daily: {
    time: ['2026-05-22', '2026-05-23'],
    weather_code: [0, 63],
    temperature_2m_max: [22.4, 18.1],
    temperature_2m_min: [14.0, 12.5],
    precipitation_sum: [0, 4.2],
    wind_speed_10m_max: [10, 18],
    precipitation_probability_max: [5, 80],
  },
};

describe('fetchForecast (API layer)', () => {
  const fetchMock = jest.fn();

  beforeAll(() => {
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('transforms the column-oriented Open-Meteo response into row-oriented DailyForecast[]', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => mockApiResponse });

    const forecast = await fetchForecast(51.5, -0.12, 'London');

    expect(forecast.city).toBe('London');
    expect(forecast.daily).toHaveLength(2);
    expect(forecast.daily[0]).toEqual({
      date: '2026-05-22',
      weatherCode: 0,
      tempMax: 22.4,
      tempMin: 14.0,
      precipitationSum: 0,
      windSpeedMax: 10,
      precipitationProbabilityMax: 5,
    });
    expect(forecast.daily[1].weatherCode).toBe(63);
  });

  it('throws a descriptive error on a non-2xx response', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) });
    await expect(fetchForecast(51.5, -0.12, 'London')).rejects.toThrow(
      /Weather API error: 500/,
    );
  });

  it('passes latitude, longitude and forecast_days as query params', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => mockApiResponse });
    await fetchForecast(40.7, -74.0, 'New York');

    const url = new URL(fetchMock.mock.calls[0][0] as string);
    expect(url.searchParams.get('latitude')).toBe('40.7');
    expect(url.searchParams.get('longitude')).toBe('-74');
    expect(url.searchParams.get('forecast_days')).toBe('7');
    expect(url.searchParams.get('timezone')).toBe('auto');
  });

  it('propagates network failures', async () => {
    fetchMock.mockRejectedValue(new Error('Connection refused'));
    await expect(fetchForecast(0, 0, 'Nowhere')).rejects.toThrow('Connection refused');
  });
});
