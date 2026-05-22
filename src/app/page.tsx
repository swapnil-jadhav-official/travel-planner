import TravelPlanner from '@/components/TravelPlanner';

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          ✈️ Travel Planner
        </h1>
        <p className="mt-2 text-gray-500">
          Search any city to see its 7-day forecast and ranked activity suggestions.
        </p>
      </header>
      <TravelPlanner />
    </main>
  );
}
