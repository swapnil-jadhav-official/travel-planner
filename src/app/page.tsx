import TravelPlanner from '@/components/TravelPlanner';
import { MESSAGES } from '@/lib/messages';

export default function Page() {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900">
          {MESSAGES.app.heading}
        </h1>
        <p className="mt-2 text-gray-500">{MESSAGES.app.subtitle}</p>
      </header>
      <TravelPlanner />
    </main>
  );
}
