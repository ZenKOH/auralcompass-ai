import { CONDITION_ORDER } from "./protocols";
import type { ConditionId, Goal, SessionRecord } from "./types";

function randomIndex(max: number): number {
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    const value = new Uint32Array(1);
    crypto.getRandomValues(value);
    return value[0] % max;
  }
  return Math.floor(Math.random() * max);
}

export function chooseNextCondition(
  sessions: SessionRecord[],
  goal: Goal,
): ConditionId {
  const relevant = sessions.filter((session) => session.goal === goal);
  const counts = new Map<ConditionId, number>(
    CONDITION_ORDER.map((condition) => [condition, 0]),
  );

  for (const session of relevant) {
    counts.set(session.conditionId, (counts.get(session.conditionId) ?? 0) + 1);
  }

  const minimum = Math.min(...counts.values());
  const candidates = CONDITION_ORDER.filter(
    (condition) => counts.get(condition) === minimum,
  );

  return candidates[randomIndex(candidates.length)];
}

export function improvementFor(session: SessionRecord): number {
  return session.goal === "relaxation"
    ? session.preRating - session.postRating
    : session.postRating - session.preRating;
}

export function ratingPrompt(goal: Goal, phase: "pre" | "post"): string {
  if (goal === "relaxation") {
    return phase === "pre"
      ? "How tense do you feel right now?"
      : "How tense do you feel after the session?";
  }
  return phase === "pre"
    ? "How ready do you feel for your therapy or exercise session?"
    : "How ready do you feel now?";
}
