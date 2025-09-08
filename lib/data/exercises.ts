/**
 * A small seed library of exercises.  
 * Each exercise includes its primary and secondary muscles as well as
 * alternative variations. Use this as a starting point and feel
 * free to add more movements and metadata such as difficulty,
 * equipment requirements and technique cues.
 */

export const EXERCISES = [
  {
    id: 'barbell_back_squat',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['core'],
    equipment: ['barbell', 'rack'],
    pattern: 'knee_dominant',
    swaps: ['goblet_squat', 'leg_press'],
  },
  {
    id: 'rdl',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['erectors'],
    equipment: ['barbell'],
    pattern: 'hip_hinge',
    swaps: ['db_rdl', 'machine_hamstring_curl'],
  },
  {
    id: 'lat_pulldown',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['biceps'],
    equipment: ['machine'],
    pattern: 'vertical_pull',
    swaps: ['pullup', 'band_lat_pulldown'],
  },
  {
    id: 'ohp',
    primaryMuscles: ['delts_front', 'delts_side', 'triceps'],
    secondaryMuscles: [],
    equipment: ['barbell'],
    pattern: 'vertical_push',
    swaps: ['db_shoulder_press'],
  },
  {
    id: 'hip_thrust',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings'],
    equipment: ['barbell', 'bench'],
    pattern: 'hip_thrust',
    swaps: ['glute_bridge', 'machine_hip_thrust'],
  },
  {
    id: 'incline_db_press',
    primaryMuscles: ['chest', 'delts_front'],
    secondaryMuscles: ['triceps'],
    equipment: ['dumbbells', 'bench'],
    pattern: 'horizontal_push',
    swaps: ['pushups', 'machine_press'],
  },
  {
    id: 'row_cable',
    primaryMuscles: ['back'],
    secondaryMuscles: ['biceps', 'delts_rear'],
    equipment: ['cable'],
    pattern: 'horizontal_pull',
    swaps: ['db_row', 'tbar_row'],
  },
] as const;