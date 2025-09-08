/**
 * Defines all of the types used across the application.  
 * Keeping your models in one place makes it easier to refactor
 * and understand data relationships.
 */

// A union of all supported muscle groups. Extend this as the
// exercise library grows.
export type Muscle =
  | 'chest'
  | 'back'
  | 'lats'
  | 'delts_front'
  | 'delts_side'
  | 'delts_rear'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'glutes'
  | 'quads'
  | 'hamstrings'
  | 'calves'
  | 'core';

// An emphasis vector maps muscles to a value between 0 and 1 indicating
// how under‑trained they are. Higher values mean more focus should be
// placed on that muscle in the program generator.
export type EmphasisVector = Partial<Record<Muscle, number>>;

// Features extracted from a progress photo. For now this is a stub
// containing simple ratios and posture flags. You can extend this
// interface with additional measurements (e.g. circumference proxies).
export interface PhotoFeatures {
  ratios: {
    shoulderWaist: number;
    hipWaist: number;
    thighCalf: number;
  };
  posture: {
    apt?: boolean; // anterior pelvic tilt
    kyphosis?: boolean; // rounded upper back
    irShoulders?: boolean; // internal rotation of shoulders
  };
  emphasis: EmphasisVector;
}

// A user’s high level goals. The goalType determines whether
// additional cardio sessions should be added for fat loss or not.
export interface UserGoal {
  goalType: 'fat_loss' | 'recomp' | 'gain';
  primaryMuscles: Muscle[];
  daysPerWeek: number;
  minutesPerSession: number;
  equipment: string[];
  trainingAge: 'novice' | 'intermediate' | 'advanced';
}

// Defines the structure of a workout item presented to the user.  
// Reps can be a range (e.g. "8-10") to support double progression.
export interface SessionItem {
  exerciseId: string;
  sets: number;
  reps: string;
  rir: number; // repetitions in reserve
  tempo?: string;
  restSec: number;
  notes?: string;
}