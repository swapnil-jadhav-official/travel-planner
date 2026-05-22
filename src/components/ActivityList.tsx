'use client';

import type { Activity } from '@/types/activity';
import { SCORE_THRESHOLD } from '@/lib/constants';
import { MESSAGES } from '@/lib/messages';
import { ACTIVITY_DISPLAY } from '@/lib/activityDisplay';

function ScoreBadge({ score }: { score: number }) {
  const colour =
    score >= SCORE_THRESHOLD.excellent
      ? 'bg-green-100 text-green-700'
      : score >= SCORE_THRESHOLD.recommended
        ? 'bg-yellow-100 text-yellow-700'
        : 'bg-red-100 text-red-600';

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${colour}`}>
      {score}/100
    </span>
  );
}

function ScoreBar({ score }: { score: number }) {
  const colour =
    score >= SCORE_THRESHOLD.excellent
      ? 'bg-green-500'
      : score >= SCORE_THRESHOLD.recommended
        ? 'bg-yellow-400'
        : 'bg-red-400';

  return (
    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
      <div
        className={`h-full rounded-full transition-all duration-500 ${colour}`}
        style={{ width: `${score}%` }}
        role="presentation"
      />
    </div>
  );
}

interface ActivityListProps {
  activities: Activity[];
  date: string;
}

export default function ActivityList({ activities, date }: ActivityListProps) {
  const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });

  return (
    <section aria-labelledby="activity-heading">
      <h2
        id="activity-heading"
        className="mb-4 text-lg font-semibold text-gray-800"
      >
        {MESSAGES.activities.heading}
        <span className="ml-2 text-sm font-normal text-gray-400">
          {MESSAGES.activities.forDatePrefix} {formattedDate}
        </span>
      </h2>

      <ol className="space-y-3" aria-label={MESSAGES.activities.listAriaLabel}>
        {activities.map((activity, index) => {
          const { name, Icon } = ACTIVITY_DISPLAY[activity.id];
          return (
            <li
              key={activity.id}
              className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-xs font-bold text-gray-500">
                {index + 1}
              </span>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                <Icon className="h-5 w-5" aria-label={name} role="img" />
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">{name}</span>
                  {activity.suitable && (
                    <span className="rounded-full bg-green-100 px-2 py-0.5 text-xs font-medium text-green-700">
                      {MESSAGES.activities.recommendedBadge}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm text-gray-500">{activity.reason}</p>
                <ScoreBar score={activity.score} />
              </div>

              <ScoreBadge score={activity.score} />
            </li>
          );
        })}
      </ol>
    </section>
  );
}
