export type ActivityId = 'skiing' | 'surfing' | 'outdoor-sightseeing' | 'indoor-sightseeing';

export interface Activity {
  id: ActivityId;
  score: number;       // 0-100, computed from weather conditions
  reason: string;      // human-readable explanation, e.g. "Cold and snowy"
  suitable: boolean;   // true if score >= SCORE_THRESHOLD.recommended
}
