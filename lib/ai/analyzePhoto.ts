import type { PhotoFeatures } from '../data/models';

/**
 * Analyse a progress photo and produce a set of measurements and
 * emphasis suggestions.  
 *
 * This implementation is a stub to illustrate the shape of the
 * returned data. In a production app you would use a computer
 * vision library (e.g. MediaPipe Pose) to extract landmarks and
 * compute meaningful ratios.
 *
 * @param uri A local URI to the captured photo
 */
export async function analyzePhoto(uri: string): Promise<PhotoFeatures> {
  // NOTE: In this stub we ignore the image and return fixed values.
  // Replace this logic with real image processing when possible.
  return {
    ratios: {
      shoulderWaist: 1.2,
      hipWaist: 1.0,
      thighCalf: 1.2,
    },
    posture: {
      apt: false,
      kyphosis: false,
      irShoulders: false,
    },
    emphasis: {
      delts_side: 0.7,
      lats: 0.6,
      glutes: 0.8,
    },
  };
}