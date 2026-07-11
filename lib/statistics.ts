import { CONDITION_ORDER } from "./protocols";
import { improvementFor } from "./experiment";
import type {
  ConditionId,
  ConditionResult,
  PersonalEvidence,
  SessionRecord,
} from "./types";

function mean(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function standardError(values: number[]): number | null {
  if (values.length < 2) return null;
  const average = mean(values);
  const variance =
    values.reduce((sum, value) => sum + (value - average) ** 2, 0) /
    (values.length - 1);
  return Math.sqrt(variance / values.length);
}

export function analyseSessions(sessions: SessionRecord[]): PersonalEvidence {
  const results: ConditionResult[] = CONDITION_ORDER.map((conditionId) => {
    const changes = sessions
      .filter((session) => session.conditionId === conditionId)
      .map(improvementFor);
    return {
      conditionId,
      count: changes.length,
      meanChange: changes.length ? mean(changes) : 0,
      standardError: standardError(changes),
    };
  });

  const completeResults = results.every((result) => result.count > 0);
  const binaural = sessions.filter((session) =>
    (["binaural_alpha", "binaural_theta"] as ConditionId[]).includes(
      session.conditionId,
    ),
  );
  const controls = sessions.filter((session) =>
    (["matched_control", "ambient_control"] as ConditionId[]).includes(
      session.conditionId,
    ),
  );
  const binauralMean = binaural.length
    ? mean(binaural.map(improvementFor))
    : null;
  const controlMean = controls.length
    ? mean(controls.map(improvementFor))
    : null;
  const estimatedDifference =
    binauralMean === null || controlMean === null
      ? null
      : binauralMean - controlMean;

  let headline = "Your experiment is still learning";
  let detail =
    "Complete at least one balanced four-session block before comparing conditions.";

  if (completeResults && sessions.length < 12) {
    headline = "An early personal signal is available";
    detail =
      "The conditions are now revealed, but more sessions are needed before the result is stable.";
  } else if (sessions.length >= 12 && estimatedDifference !== null) {
    if (estimatedDifference >= 0.75) {
      headline = "Binaural conditions look more helpful for you";
      detail =
        "This is a personal experimental signal, not a medical conclusion. Continue testing to see whether it persists.";
    } else if (estimatedDifference <= -0.75) {
      headline = "Control audio looks at least as helpful for you";
      detail =
        "Your data do not currently support adding binaural stimulation to the soundscape.";
    } else {
      headline = "No clear binaural advantage yet";
      detail =
        "Your responses to binaural and control audio are currently too similar to distinguish.";
    }
  }

  return {
    totalSessions: sessions.length,
    blockComplete: completeResults,
    binauralMean,
    controlMean,
    estimatedDifference,
    headline,
    detail,
    results,
  };
}
