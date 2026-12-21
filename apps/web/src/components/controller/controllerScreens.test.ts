import { describe, expect, it } from "vitest";
import {
  clampDeadZone,
  clampSensitivity,
  DEFAULT_DEAD_ZONE,
  DEFAULT_SENSITIVITY,
  formatDeadZone,
  formatRetryLabel,
  formatRoomCodeSpaced,
  formatSensitivity,
  getPlayerInitial,
  getPlayerSlot,
  sliderPercent,
} from "./controllerParts";

describe("controller post-setup helpers", () => {
  it("clamps and formats sensitivity values", () => {
    expect(clampSensitivity(0.1)).toBe(0.5);
    expect(clampSensitivity(3.5)).toBe(2.0);
    expect(clampSensitivity(1.44)).toBe(1.4);
    expect(clampSensitivity(Number.NaN)).toBe(DEFAULT_SENSITIVITY);
    expect(formatSensitivity(1.4)).toBe("1.4×");
  });

  it("clamps and formats dead-zone degrees", () => {
    expect(clampDeadZone(-5)).toBe(0);
    expect(clampDeadZone(28)).toBe(20);
    expect(clampDeadZone(7.6)).toBe(8);
    expect(clampDeadZone(Number.POSITIVE_INFINITY)).toBe(DEFAULT_DEAD_ZONE);
    expect(formatDeadZone(8)).toBe("8°");
  });

  it("formats retry labels with safe bounds and zero padding", () => {
    expect(formatRetryLabel(2, 5)).toBe("RETRY 02 / 05");
    expect(formatRetryLabel(0, 5)).toBe("RETRY 01 / 05");
    expect(formatRetryLabel(9, 5)).toBe("RETRY 05 / 05");
    expect(formatRetryLabel(1, 0)).toBe("RETRY 01 / 01");
  });

  it("formats room codes and player identity metadata", () => {
    expect(formatRoomCodeSpaced("w7kp")).toBe("W 7 K P");
    expect(getPlayerInitial("  maya ")).toBe("M");
    expect(getPlayerInitial("   ")).toBe("P");

    const p1 = getPlayerSlot("sky");
    expect(p1.label).toBe("PLAYER 01");
    expect(p1.hex).toBe("#38BDF8");
    expect(p1.shape).toBe("circle");

    const p4 = getPlayerSlot("pink");
    expect(p4.label).toBe("PLAYER 04");
    expect(p4.shape).toBe("square");
  });

  it("computes slider fill percentages safely", () => {
    expect(sliderPercent(0.5, 0.5, 2.0)).toBe("0%");
    expect(sliderPercent(2.0, 0.5, 2.0)).toBe("100%");
    expect(sliderPercent(10, 0, 20)).toBe("50%");
    expect(sliderPercent(5, 10, 10)).toBe("0%");
  });
});
