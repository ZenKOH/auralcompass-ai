import { describe, expect, it } from "vitest";
import { clampDuration, clampRating } from "../lib/safety";
import { PROTOCOLS } from "../lib/protocols";

describe("safety constraints", () => {
  it("limits session duration", () => {
    expect(clampDuration(99)).toBe(10);
    expect(clampDuration(-2)).toBe(1);
  });

  it("limits ratings to the declared scale", () => {
    expect(clampRating(18)).toBe(10);
    expect(clampRating(-5)).toBe(0);
  });

  it("keeps protocol gains conservative and carrier frequencies audible", () => {
    for (const protocol of Object.values(PROTOCOLS)) {
      expect(protocol.toneGain).toBeLessThanOrEqual(0.04);
      expect(protocol.noiseGain).toBeLessThanOrEqual(0.04);
      expect(protocol.carrierHz).toBeGreaterThanOrEqual(100);
      expect(protocol.carrierHz).toBeLessThanOrEqual(1000);
    }
  });
});
