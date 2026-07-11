import { describe, expect, it } from "vitest";
import { chooseNextCondition, improvementFor } from "../lib/experiment";
import type { ConditionId, Goal, SessionRecord } from "../lib/types";

function session(
  conditionId: ConditionId,
  goal: Goal = "relaxation",
  preRating = 7,
  postRating = 4,
): SessionRecord {
  return {
    id: `${conditionId}-${Math.random()}`,
    createdAt: "2026-07-11T00:00:00.000Z",
    completedAt: "2026-07-11T00:05:00.000Z",
    goal,
    conditionId,
    protocolVersion: "test",
    durationSeconds: 300,
    listenedSeconds: 300,
    preRating,
    postRating,
    helpfulness: 5,
    discomfort: false,
  };
}

describe("experiment allocation", () => {
  it("selects the missing condition in a nearly complete block", () => {
    const sessions = [
      session("binaural_alpha"),
      session("binaural_theta"),
      session("matched_control"),
    ];
    expect(chooseNextCondition(sessions, "relaxation")).toBe("ambient_control");
  });

  it("balances each goal independently", () => {
    const sessions = [
      session("binaural_alpha", "relaxation"),
      session("binaural_theta", "relaxation"),
      session("matched_control", "relaxation"),
      session("ambient_control", "therapy_readiness"),
    ];
    expect(chooseNextCondition(sessions, "relaxation")).toBe("ambient_control");
  });
});

describe("goal-normalised improvement", () => {
  it("treats reduced tension as improvement", () => {
    expect(improvementFor(session("matched_control", "relaxation", 8, 3))).toBe(5);
  });

  it("treats increased readiness as improvement", () => {
    expect(
      improvementFor(session("matched_control", "therapy_readiness", 3, 8)),
    ).toBe(5);
  });
});
