import { searchCities } from '@/lib/api/geocoding';

describe('searchCities (API layer)', () => {
  const fetchMock = jest.fn();

  beforeAll(() => {
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('returns parsed cities on a successful response', async () => {
    fetchMock.mockResolvedValue({
      ok: true,
      json: async () => ({
        results: [
          {
            id: 1,
            name: 'London',
            country: 'United Kingdom',
            country_code: 'GB',
            latitude: 51.5,
            longitude: -0.12,
          },
        ],
      }),
    });

    const cities = await searchCities('London');
    expect(cities).toHaveLength(1);
    expect(cities[0].name).toBe('London');
  });

  it('returns an empty array when the API omits the results field', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({}) });
    const cities = await searchCities('zzz');
    expect(cities).toEqual([]);
  });

  it('skips the network call entirely for blank input', async () => {
    const cities = await searchCities('   ');
    expect(cities).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('throws a descriptive error when the API returns a non-2xx status', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 503, json: async () => ({}) });
    await expect(searchCities('London')).rejects.toThrow(/Geocoding API error: 503/);
  });

  it('propagates network failures', async () => {
    fetchMock.mockRejectedValue(new Error('Network down'));
    await expect(searchCities('London')).rejects.toThrow('Network down');
  });

  it('sends the configured query params (name, count, language, format)', async () => {
    fetchMock.mockResolvedValue({ ok: true, json: async () => ({ results: [] }) });
    await searchCities('Paris', 5);

    const url = new URL((fetchMock.mock.calls[0][0] as string));
    expect(url.searchParams.get('name')).toBe('Paris');
    expect(url.searchParams.get('count')).toBe('5');
    expect(url.searchParams.get('language')).toBe('en');
    expect(url.searchParams.get('format')).toBe('json');
  });
});
