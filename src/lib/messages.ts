/**
 * Centralised user-facing copy.
 *
 * Keeping every string in one place makes the app trivially translatable
 * later (swap this file for a locale-aware resolver) and gives the test
 * suite stable selectors that do not break when copy is reworded.
 */

export const MESSAGES = {
  app: {
    title: 'Travel Planner',
    description:
      'Search cities, view weather forecasts and get ranked activity recommendations.',
    heading: '✈️ Travel Planner',
    subtitle:
      'Search any city to see its 7-day forecast and ranked activity suggestions.',
    placeholderEmpty: 'Start by searching for a city above',
  },
  search: {
    label: 'Search for a city',
    placeholder: 'e.g. London, Paris, Tokyo...',
    suggestionsAriaLabel: 'City suggestions',
    loadError: 'Failed to load cities. Please try again.',
    noResults: (query: string) => `No cities found for "${query}"`,
  },
  forecast: {
    heading: (days: number) => `${days}-Day Forecast`,
    loadingAriaLabel: 'Loading forecast',
    loadErrorTitle: 'Failed to load forecast',
    loadErrorFallback: 'Please try again.',
    today: 'Today',
  },
  activities: {
    heading: 'Activity Recommendations',
    forDatePrefix: 'for',
    listAriaLabel: 'Activities ranked by suitability',
    recommendedBadge: 'Recommended',
    loadingAriaLabel: 'Loading activities',
  },
  errors: {
    boundaryTitle: 'Something went wrong',
    boundaryFallback: 'An unexpected error occurred.',
    tryAgain: 'Try again',
  },
} as const;
