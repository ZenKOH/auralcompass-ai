export const SAFETY_POINTS = [
  "Use comfortable listening levels and never raise the volume to overcome a noisy environment.",
  "Do not use the app while driving, cycling, operating equipment or when attention to your surroundings is required.",
  "Stop immediately if the sound causes discomfort, dizziness, headache, agitation or ringing in the ears.",
  "This is a general-wellness experiment. It does not diagnose, treat or replace professional care.",
];

export const SESSION_MAX_MINUTES = 10;

export function clampDuration(minutes: number): number {
  if (!Number.isFinite(minutes)) return 5;
  return Math.min(SESSION_MAX_MINUTES, Math.max(1, Math.round(minutes)));
}

export function clampRating(value: number): number {
  if (!Number.isFinite(value)) return 5;
  return Math.min(10, Math.max(0, Math.round(value)));
}
