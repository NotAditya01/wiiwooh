import { PLAYER_COLORS, ROOM_CODE_LEN } from "@wiiwooh/shared";

export type PlayerColor = (typeof PLAYER_COLORS)[number];

/**
 * Strip non-letter characters and disallowed letters (I, O), convert to uppercase,
 * and clamp to ROOM_CODE_LEN (4).
 */
export function sanitizeRoomCode(raw: string): string {
  return raw
    .toUpperCase()
    .replace(/[^A-HJ-NP-Z]/g, "")
    .slice(0, ROOM_CODE_LEN);
}

export function isRoomCodeValid(code: string): boolean {
  return /^[A-HJ-NP-Z]{4}$/.test(code);
}

export function isPlayerNameValid(name: string): boolean {
  const trimmed = name.trim();
  return trimmed.length >= 1 && trimmed.length <= 12;
}

export function isJoinValid(
  roomCode: string,
  name: string,
  color: PlayerColor | null,
  takenColors: readonly PlayerColor[] = [],
): boolean {
  if (!isRoomCodeValid(roomCode)) return false;
  if (!isPlayerNameValid(name)) return false;
  if (!color || takenColors.includes(color)) return false;
  return true;
}
