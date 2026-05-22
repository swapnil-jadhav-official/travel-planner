'use client';

import { useQuery } from '@tanstack/react-query';
import gql from 'graphql-tag';
import { gqlClient } from '@/lib/graphql/client';
import { useDebounce } from './useDebounce';
import { QUERY_KEYS, STALE_TIME, DEBOUNCE_DELAY, MIN_SEARCH_LENGTH } from '@/lib/constants';
import type { City } from '@/types/city';

const SEARCH_CITIES_QUERY = gql`
  query SearchCities($query: String!, $count: Int) {
    searchCities(query: $query, count: $count) {
      id
      name
      country
      country_code
      latitude
      longitude
      admin1
    }
  }
`;

interface SearchCitiesData {
  searchCities: City[];
}

export function useCitySearch(query: string) {
  const debouncedQuery = useDebounce(query, DEBOUNCE_DELAY);

  return useQuery({
    queryKey: [QUERY_KEYS.cities, debouncedQuery],
    queryFn: () =>
      gqlClient.query<SearchCitiesData>(SEARCH_CITIES_QUERY, {
        query: debouncedQuery,
      }),
    enabled: debouncedQuery.trim().length >= MIN_SEARCH_LENGTH,
    staleTime: STALE_TIME.cities,
    select: (data) => data.searchCities,
  });
}
