import type { UserGoal, PhotoFeatures, SessionItem, Muscle } from '../data/models';
import { EXERCISES } from '../data/exercises';

/**
 * Allocate training volume (sets per week) to each muscle group based on
 * the user’s training age, selected goals and photo‑derived emphasis.
 *
 * @param goal The user’s goals
 * @param feats Features extracted from their progress photo
 * @returns A map of muscles to number of sets per week
 */
export function allocateVolume(goal: UserGoal, feats: PhotoFeatures): Record<Muscle, number> {
  // Base weekly sets depend on training age
  const base = goal.trainingAge === 'novice' ? 8 : goal.trainingAge === 'intermediate' ? 12 : 15;
  const muscles: Muscle[] = [
    'chest', 'back', 'lats', 'delts_front', 'delts_side', 'delts_rear',
    'biceps', 'triceps', 'forearms', 'glutes', 'quads', 'hamstrings', 'calves', 'core',
  ];
  const volumes: Record<Muscle, number> = {} as Record<Muscle, number>;
  muscles.forEach((m) => {
    volumes[m] = base;
  });
  // Add additional sets to user‑selected primary muscles
  goal.primaryMuscles.forEach((m) => {
    volumes[m] += 4;
  });
  // Adjust volumes based on photo analysis emphasis vector
  Object.entries(feats.emphasis).forEach(([muscle, value]) => {
    const m = muscle as Muscle;
    volumes[m] += Math.round(4 * value);
  });
  // Ensure minimum and maximum weekly sets
  muscles.forEach((m) => {
    volumes[m] = Math.min(Math.max(volumes[m], 6), 20);
  });
  return volumes;
}

/**
 * Generate a weekly plan by distributing the allocated sets across the
 * user’s available training days. This is a simplified example that
 * pairs muscles in push/pull/legs splits and assigns compound exercises.
 *
 * @param volumes Map of muscles to sets per week
 * @param days Number of training days per week
 */
export function buildWeekPlan(volumes: Record<Muscle, number>, days: number): SessionItem[][] {
  // For simplicity we will build a push/pull/legs rotation.  
  // This function returns an array of length `days` containing arrays of
  // SessionItems. Each session focuses on a subset of muscles.
  const sessions: SessionItem[][] = [];
  // Determine sets per session by dividing weekly volume by number of sessions
  const setsPerSession: Record<Muscle, number> = {} as Record<Muscle, number>;
  Object.entries(volumes).forEach(([m, sets]) => {
    setsPerSession[m as Muscle] = Math.ceil(sets / days);
  });

  // Create a simple rotation: 1 = push (chest/shoulders/triceps), 2 = pull (back/lats/biceps), 3 = legs (quads/hamstrings/glutes)
  const rotation: ((muscle: Muscle) => boolean)[] = [
    (m) => ['chest', 'delts_front', 'delts_side', 'triceps'].includes(m),
    (m) => ['back', 'lats', 'biceps', 'delts_rear'].includes(m),
    (m) => ['quads', 'hamstrings', 'glutes', 'calves'].includes(m),
  ];
  for (let d = 0; d < days; d++) {
    const isTarget = rotation[d % rotation.length];
    const dayItems: SessionItem[] = [];
    Object.entries(setsPerSession).forEach(([muscle, sets]) => {
      const m = muscle as Muscle;
      if (sets > 0 && isTarget(m)) {
        // Choose an exercise that trains this muscle
        const exercise = EXERCISES.find((e) => e.primaryMuscles.includes(m));
        if (!exercise) return;
        // Spread sets across exercises if there are multiple muscles for the session
        const targetSets = Math.min(sets, 3);
        dayItems.push({
          exerciseId: exercise.id,
          sets: targetSets,
          reps: '8-12',
          rir: 1,
          restSec: 90,
          notes: undefined,
        });
      }
    });
    sessions.push(dayItems);
  }
  return sessions;
}

/**
 * Convert the structured week plan into a human friendly description.
 * Normally this would call a language model. Here we build a simple
 * textual outline programmatically for demonstration.
 */
export function writeHumanPlan(weekPlan: SessionItem[][]): string {
  let output = '4‑week Training Plan\n\n';
  weekPlan.forEach((session, idx) => {
    output += `Day ${idx + 1}:\n`;
    session.forEach((item) => {
      output += `  - ${item.exerciseId.replace(/_/g, ' ')}: ${item.sets} sets of ${item.reps} reps @ RIR ${item.rir}, rest ${item.restSec}s\n`;
    });
    output += '\n';
  });
  output += 'Repeat this schedule for the duration of the block.\n';
  return output;
}