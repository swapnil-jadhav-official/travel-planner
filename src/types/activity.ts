export type ActivityId = 'skiing' | 'surfing' | 'outdoor-sightseeing' | 'indoor-sightseeing';

export interface Activity {
  id: ActivityId;
  name: string;
  emoji: string;
  score: number;       // 0–100, computed from weather conditions
  reason: string;      // human-readable explanation e.g. "Great — cold and snowy"
  suitable: boolean;   // true if score >= SCORE_THRESHOLD.recommended
}
