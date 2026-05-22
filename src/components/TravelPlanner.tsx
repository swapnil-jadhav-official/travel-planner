'use client';

import { useState } from 'react';
import { Globe } from 'lucide-react';
import CitySearch from './CitySearch';
import ForecastCard from './ForecastCard';
import ActivityList from './ActivityList';
import ErrorBoundary from './ErrorBoundary';
import { ForecastSkeleton, ActivitySkeleton } from './SkeletonLoader';
import { useForecast } from '@/hooks/useForecast';
import { rankActivities } from '@/lib/activities/ranking';
import { MESSAGES } from '@/lib/messages';
import { FORECAST_DAYS } from '@/lib/constants';
import type { City } from '@/types/city';

function ForecastSection({ city }: { city: City }) {
  const { data: forecast, isLoading, isError, error } = useForecast(city);

  if (isLoading) {
    return (
      <div className="mt-8 space-y-8">
        <ForecastSkeleton />
        <ActivitySkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div
        role="alert"
        className="mt-8 rounded-xl border border-red-200 bg-red-50 p-6 text-center"
      >
        <p className="font-semibold text-red-700">
          {MESSAGES.forecast.loadErrorTitle}
        </p>
        <p className="mt-1 text-sm text-red-500">
          {error instanceof Error ? error.message : MESSAGES.forecast.loadErrorFallback}
        </p>
      </div>
    );
  }

  if (!forecast) return null;

  const today = forecast.daily[0];
  const rankedActivities = rankActivities(today);

  return (
    <div className="mt-8 space-y-8">
      <section aria-labelledby="forecast-heading">
        <h2
          id="forecast-heading"
          className="mb-4 text-lg font-semibold text-gray-800"
        >
          {MESSAGES.forecast.heading(FORECAST_DAYS)}
          <span className="ml-2 text-sm font-normal text-gray-400">
            {city.name}, {city.country}
          </span>
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {forecast.daily.map((day, index) => (
            <ForecastCard key={day.date} forecast={day} isToday={index === 0} />
          ))}
        </div>
      </section>

      <ActivityList activities={rankedActivities} date={today.date} />
    </div>
  );
}

export default function TravelPlanner() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  return (
    <div>
      <ErrorBoundary>
        <CitySearch onCitySelect={setSelectedCity} />
      </ErrorBoundary>

      {selectedCity && (
        <ErrorBoundary>
          <ForecastSection city={selectedCity} />
        </ErrorBoundary>
      )}

      {!selectedCity && (
        <div className="mt-16 flex flex-col items-center gap-4 text-gray-400">
          <Globe className="h-14 w-14" aria-hidden="true" />
          <p className="text-lg">{MESSAGES.app.placeholderEmpty}</p>
        </div>
      )}
    </div>
  );
}
