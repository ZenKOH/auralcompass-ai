import { describe, expect, it } from "vitest";
import { analyseSessions } from "../lib/statistics";
import type { ConditionId, SessionRecord } from "../lib/types";

function makeSession(conditionId: ConditionId, change: number): SessionRecord {
  return {
    id: `${conditionId}-${change}-${Math.random()}`,
    createdAt: "2026-07-11T00:00:00.000Z",
    completedAt: "2026-07-11T00:05:00.000Z",
    goal: "relaxation",
    conditionId,
    protocolVersion: "test",
    durationSeconds: 300,
    listenedSeconds: 300,
    preRating: 5,
    postRating: 5 - change,
    helpfulness: 5,
    discomfort: false,
  };
}

describe("personal evidence", () => {
  it("keeps conditions blinded until all four are represented", () => {
    const evidence = analyseSessions([
      makeSession("binaural_alpha", 2),
      makeSession("binaural_theta", 2),
      makeSession("matched_control", 1),
    ]);
    expect(evidence.blockComplete).toBe(false);
    expect(evidence.estimatedDifference).toBe(1);
  });

  it("recognises a persistent positive binaural signal after twelve sessions", () => {
    const sessions = Array.from({ length: 3 }).flatMap(() => [
      makeSession("binaural_alpha", 3),
      makeSession("binaural_theta", 3),
      makeSession("matched_control", 1),
      makeSession("ambient_control", 1),
    ]);
    const evidence = analyseSessions(sessions);
    expect(evidence.blockComplete).toBe(true);
    expect(evidence.estimatedDifference).toBe(2);
    expect(evidence.headline).toContain("more helpful");
  });

  it("reports no clear advantage for similar responses", () => {
    const sessions = Array.from({ length: 3 }).flatMap(() => [
      makeSession("binaural_alpha", 2),
      makeSession("binaural_theta", 2),
      makeSession("matched_control", 2),
      makeSession("ambient_control", 2),
    ]);
    expect(analyseSessions(sessions).headline).toContain("No clear");
  });
});
