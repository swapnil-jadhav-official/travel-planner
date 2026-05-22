import { Mountain, Waves, TreePine, Landmark } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ActivityId } from '@/types/activity';

/**
 * UI-layer metadata for each activity ID.
 *
 * Kept separate from lib/activities/ranking.ts so the scoring logic
 * remains a pure module with no React or icon-library imports.
 */
export const ACTIVITY_DISPLAY: Record<ActivityId, { name: string; Icon: LucideIcon }> = {
  skiing: { name: 'Skiing', Icon: Mountain },
  surfing: { name: 'Surfing', Icon: Waves },
  'outdoor-sightseeing': { name: 'Outdoor Sightseeing', Icon: TreePine },
  'indoor-sightseeing': { name: 'Indoor Sightseeing', Icon: Landmark },
};
