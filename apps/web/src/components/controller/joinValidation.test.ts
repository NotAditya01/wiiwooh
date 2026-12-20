import { describe, expect, it } from "vitest";
import { isJoinValid, isPlayerNameValid, isRoomCodeValid, sanitizeRoomCode } from "./joinUtils";

describe("controller join validation", () => {
  it("sanitizes room codes to uppercase letters excluding I and O", () => {
    expect(sanitizeRoomCode("w7kp")).toBe("WKP");
    expect(sanitizeRoomCode("ioab")).toBe("AB");
    expect(sanitizeRoomCode("abcdef")).toBe("ABCD");
    expect(sanitizeRoomCode("12-xy!z")).toBe("XYZ");
  });

  it("validates 4-letter room codes", () => {
    expect(isRoomCodeValid("WKPA")).toBe(true);
    expect(isRoomCodeValid("WKP")).toBe(false);
    expect(isRoomCodeValid("WKPI")).toBe(false);
    expect(isRoomCodeValid("WKPO")).toBe(false);
  });

  it("validates trimmed player names between 1 and 12 characters", () => {
    expect(isPlayerNameValid("Maya")).toBe(true);
    expect(isPlayerNameValid("   ")).toBe(false);
    expect(isPlayerNameValid("123456789012")).toBe(true);
    expect(isPlayerNameValid("1234567890123")).toBe(false);
  });

  it("requires valid code, name, and non-taken color to join", () => {
    expect(isJoinValid("WKPA", "Maya", "sky", ["orange"])).toBe(true);
    expect(isJoinValid("WKPA", "Maya", "orange", ["orange"])).toBe(false);
    expect(isJoinValid("WKP", "Maya", "sky", [])).toBe(false);
    expect(isJoinValid("WKPA", "", "sky", [])).toBe(false);
    expect(isJoinValid("WKPA", "Maya", null, [])).toBe(false);
  });
});
