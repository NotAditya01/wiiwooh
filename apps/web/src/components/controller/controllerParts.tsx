import type { PlayerColor } from "./joinUtils";

export const DEFAULT_SENSITIVITY = 1.4;
export const MIN_SENSITIVITY = 0.5;
export const MAX_SENSITIVITY = 2.0;

export const DEFAULT_DEAD_ZONE = 8;
export const MIN_DEAD_ZONE = 0;
export const MAX_DEAD_ZONE = 20;

export type PlayerShape = "circle" | "triangle" | "diamond" | "square";

export type PlayerSlotMeta = {
  slot: number;
  code: string;
  label: string;
  hex: string;
  shape: PlayerShape;
};

export const PLAYER_SLOT_ORDER: readonly PlayerColor[] = [
  "sky",
  "orange",
  "green",
  "pink",
] as const;

export const PLAYER_SLOTS: Record<PlayerColor, PlayerSlotMeta> = {
  sky: { slot: 1, code: "P1", label: "PLAYER 01", hex: "#38BDF8", shape: "circle" },
  orange: { slot: 2, code: "P2", label: "PLAYER 02", hex: "#FB923C", shape: "triangle" },
  green: { slot: 3, code: "P3", label: "PLAYER 03", hex: "#4ADE80", shape: "diamond" },
  pink: { slot: 4, code: "P4", label: "PLAYER 04", hex: "#F472B6", shape: "square" },
};

export function getPlayerSlot(color: PlayerColor): PlayerSlotMeta {
  return PLAYER_SLOTS[color];
}

export function getPlayerInitial(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return "P";
  return trimmed[0].toUpperCase();
}

export function formatRoomCodeSpaced(code: string): string {
  const clean = code.trim().toUpperCase().replace(/\s+/g, "");
  return clean.split("").join(" ");
}

export function clampSensitivity(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_SENSITIVITY;
  const bounded = Math.min(MAX_SENSITIVITY, Math.max(MIN_SENSITIVITY, value));
  return Math.round(bounded * 10) / 10;
}

export function clampDeadZone(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_DEAD_ZONE;
  const bounded = Math.min(MAX_DEAD_ZONE, Math.max(MIN_DEAD_ZONE, value));
  return Math.round(bounded);
}

export function formatSensitivity(value: number): string {
  return `${clampSensitivity(value).toFixed(1)}×`;
}

export function formatDeadZone(value: number): string {
  return `${clampDeadZone(value)}°`;
}

export function formatRetryLabel(attempt: number, maxAttempts: number): string {
  const safeMax = Number.isFinite(maxAttempts) ? Math.max(1, Math.round(maxAttempts)) : 5;
  const safeAttempt = Number.isFinite(attempt)
    ? Math.min(safeMax, Math.max(1, Math.round(attempt)))
    : 1;
  const left = String(safeAttempt).padStart(2, "0");
  const right = String(safeMax).padStart(2, "0");
  return `RETRY ${left} / ${right}`;
}

export function sliderPercent(value: number, min: number, max: number): string {
  if (max <= min) return "0%";
  const ratio = Math.min(1, Math.max(0, (value - min) / (max - min)));
  return `${Math.round(ratio * 100)}%`;
}

export function PlayerShapeMark({
  shape,
  color,
  sizeClass = "size-3",
}: {
  shape: PlayerShape;
  color: string;
  sizeClass?: string;
}) {
  if (shape === "circle") {
    return (
      <span
        aria-hidden="true"
        className={`inline-block rounded-full ${sizeClass}`}
        style={{ backgroundColor: color }}
      />
    );
  }
  if (shape === "square") {
    return (
      <span
        aria-hidden="true"
        className={`inline-block rounded-[2px] ${sizeClass}`}
        style={{ backgroundColor: color }}
      />
    );
  }
  if (shape === "diamond") {
    return (
      <span
        aria-hidden="true"
        className={`inline-block rotate-45 rounded-[2px] ${sizeClass}`}
        style={{ backgroundColor: color }}
      />
    );
  }
  return (
    <svg viewBox="0 0 16 16" className={sizeClass} aria-hidden="true">
      <polygon points="8,1.5 15,14 1,14" fill={color} />
    </svg>
  );
}

export function PlayerLedBank({
  activeColor,
  compact = false,
}: {
  activeColor: PlayerColor;
  compact?: boolean;
}) {
  const activeSlot = getPlayerSlot(activeColor);

  return (
    <div
      aria-label={`${activeSlot.label} active`}
      className={`inline-flex items-center rounded-lg border border-[#232842] bg-[#0D1117] ${
        compact ? "gap-2 px-2.5 py-1.5" : "gap-3 px-4 py-2"
      }`}
    >
      {PLAYER_SLOT_ORDER.map((slotColor) => {
        const isCurrent = slotColor === activeColor;
        const slotMeta = PLAYER_SLOTS[slotColor];
        return (
          <span
            key={slotColor}
            className="block size-2.5 rounded-full transition-colors duration-150"
            style={
              isCurrent
                ? {
                    backgroundColor: slotMeta.hex,
                    boxShadow: `0 0 8px ${slotMeta.hex}`,
                  }
                : {
                    backgroundColor: "transparent",
                    border: "1.5px solid #232842",
                  }
            }
          />
        );
      })}
    </div>
  );
}

export function SettingsGearButton({
  onClick,
  label = "Open controller settings",
}: {
  onClick?: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-12 min-h-12 min-w-12 shrink-0 touch-manipulation items-center justify-center rounded-xl border border-[#232842] bg-[#121526] text-white shadow-[0_3px_0_#090C14] transition-transform duration-150 hover:border-[#7D859E]/70 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5]"
    >
      <svg
        viewBox="0 0 24 24"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
      </svg>
    </button>
  );
}

export function MicroVentGrid({ cols = 5, rows = 3 }: { cols?: number; rows?: number }) {
  const dots: number[] = [];
  for (let i = 0; i < cols * rows; i += 1) {
    dots.push(i);
  }
  return (
    <div
      aria-hidden="true"
      className="grid gap-1.5"
      style={{ gridTemplateColumns: `repeat(${cols}, 4px)` }}
    >
      {dots.map((dot) => (
        <span key={dot} className="size-1 rounded-full border border-[#232842]" />
      ))}
    </div>
  );
}
