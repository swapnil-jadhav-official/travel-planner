import gql from 'graphql-tag';
import { gqlClient } from '@/lib/graphql/client';

describe('gqlClient', () => {
  const fetchMock = jest.fn();

  beforeAll(() => {
    global.fetch = fetchMock as unknown as typeof fetch;
  });

  beforeEach(() => {
    fetchMock.mockReset();
  });

  it('executes a typed query against the in-memory schema and returns data', async () => {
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

    const query = gql`
      query Q($query: String!) {
        searchCities(query: $query) {
          id
          name
          country
        }
      }
    `;

    const result = await gqlClient.query<{
      searchCities: Array<{ id: number; name: string; country: string }>;
    }>(query, { query: 'London' });

    expect(result.searchCities).toHaveLength(1);
    expect(result.searchCities[0].name).toBe('London');
  });

  it('throws when the underlying resolver fails', async () => {
    fetchMock.mockResolvedValue({ ok: false, status: 500, json: async () => ({}) });

    const query = gql`
      query Q($query: String!) {
        searchCities(query: $query) {
          id
          name
        }
      }
    `;

    await expect(
      gqlClient.query(query, { query: 'London' }),
    ).rejects.toThrow(/Geocoding API error: 500/);
  });

  it('throws when the query references an unknown field', async () => {
    const badQuery = gql`
      query Q {
        nonexistentField
      }
    `;

    await expect(gqlClient.query(badQuery)).rejects.toThrow();
  });
});
