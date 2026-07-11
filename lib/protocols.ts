import type { AudioProtocol, ConditionId } from "./types";

export const PROTOCOL_VERSION = "acp-0.1";

export const CONDITION_ORDER: ConditionId[] = [
  "binaural_alpha",
  "binaural_theta",
  "matched_control",
  "ambient_control",
];

export const PROTOCOLS: Record<ConditionId, AudioProtocol> = {
  binaural_alpha: {
    id: "binaural_alpha",
    internalLabel: "10 Hz binaural + filtered noise",
    carrierHz: 220,
    beatHz: 10,
    toneGain: 0.035,
    noiseGain: 0.028,
    rampSeconds: 3,
  },
  binaural_theta: {
    id: "binaural_theta",
    internalLabel: "6 Hz binaural + filtered noise",
    carrierHz: 220,
    beatHz: 6,
    toneGain: 0.035,
    noiseGain: 0.028,
    rampSeconds: 3,
  },
  matched_control: {
    id: "matched_control",
    internalLabel: "Matched stereo tone + filtered noise",
    carrierHz: 220,
    beatHz: 0,
    toneGain: 0.035,
    noiseGain: 0.028,
    rampSeconds: 3,
  },
  ambient_control: {
    id: "ambient_control",
    internalLabel: "Filtered noise control",
    carrierHz: 220,
    beatHz: 0,
    toneGain: 0,
    noiseGain: 0.034,
    rampSeconds: 3,
  },
};

export const PUBLIC_CONDITION_LABELS: Record<ConditionId, string> = {
  binaural_alpha: "Binaural protocol A",
  binaural_theta: "Binaural protocol B",
  matched_control: "Matched audio control",
  ambient_control: "Ambient control",
};
