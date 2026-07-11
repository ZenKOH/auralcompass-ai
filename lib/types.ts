export type Goal = "relaxation" | "therapy_readiness";

export type ConditionId =
  | "binaural_alpha"
  | "binaural_theta"
  | "matched_control"
  | "ambient_control";

export interface AudioProtocol {
  id: ConditionId;
  internalLabel: string;
  carrierHz: number;
  beatHz: number;
  toneGain: number;
  noiseGain: number;
  rampSeconds: number;
}

export interface SessionRecord {
  id: string;
  createdAt: string;
  completedAt: string;
  goal: Goal;
  conditionId: ConditionId;
  protocolVersion: string;
  durationSeconds: number;
  listenedSeconds: number;
  preRating: number;
  postRating: number;
  helpfulness: number;
  discomfort: boolean;
  notes?: string;
}

export interface AppState {
  schemaVersion: 1;
  onboarded: boolean;
  sessions: SessionRecord[];
}

export interface ConditionResult {
  conditionId: ConditionId;
  count: number;
  meanChange: number;
  standardError: number | null;
}

export interface PersonalEvidence {
  totalSessions: number;
  blockComplete: boolean;
  binauralMean: number | null;
  controlMean: number | null;
  estimatedDifference: number | null;
  headline: string;
  detail: string;
  results: ConditionResult[];
}
