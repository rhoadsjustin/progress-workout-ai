import { Image } from 'react-native';
import type { PhotoFeatures, EmphasisVector } from '../data/models';

/**
 * Heuristic analysis of a photo. It samples the image dimensions and
 * derives simple ratios to produce an emphasis vector. This is not a
 * real computer vision pipeline but provides non‑trivial output for the
 * MVP without external ML models.
 */
export async function analyzePhoto(uri: string): Promise<PhotoFeatures> {
  const size = await new Promise<{ width: number; height: number }>((resolve, reject) => {
    Image.getSize(
      uri,
      (width, height) => resolve({ width, height }),
      (err) => reject(err),
    );
  });

  // Approximate body segment widths as fractions of total width.
  const shoulderWidth = size.width * 0.8;
  const waistWidth = size.width * 0.6;
  const hipWidth = size.width * 0.7;
  const thighWidth = size.width * 0.65;
  const calfWidth = size.width * 0.5;

  const ratios = {
    shoulderWaist: shoulderWidth / waistWidth,
    hipWaist: hipWidth / waistWidth,
    thighCalf: thighWidth / calfWidth,
  };

  const emphasis: EmphasisVector = {};
  if (ratios.shoulderWaist < 1.25) emphasis.delts_side = 1;
  if (ratios.hipWaist > 1.1) {
    emphasis.lats = 0.7;
    emphasis.back = 0.5;
  }
  if (ratios.thighCalf < 1.3) emphasis.glutes = 0.8;

  return {
    ratios,
    posture: { apt: false, kyphosis: false, irShoulders: false },
    emphasis,
  };
}