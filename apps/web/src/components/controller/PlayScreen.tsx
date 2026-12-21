import { useState } from "react";
import { ControllerShell } from "./ControllerShell";
import {
  getPlayerSlot,
  MicroVentGrid,
  PlayerLedBank,
  PlayerShapeMark,
  SettingsGearButton,
} from "./controllerParts";
import type { PlayerColor } from "./joinUtils";

export type PlayScreenProps = {
  playerName: string;
  playerColor: PlayerColor;
  onFire: () => void;
  onRecenter: () => void;
  onOpenSettings?: () => void;
  disabled?: boolean;
};

export function PlayScreen({
  playerName,
  playerColor,
  onFire,
  onRecenter,
  onOpenSettings,
  disabled = false,
}: PlayScreenProps) {
  const [firePressed, setFirePressed] = useState(false);
  const [recenterPressed, setRecenterPressed] = useState(false);

  const slot = getPlayerSlot(playerColor);
  const displayName = playerName.trim() || "Player";

  const centerPill = (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-[#232842] bg-[#0D1117] px-2.5 py-1.5 pr-4">
      <PlayerLedBank activeColor={playerColor} compact />
      <span
        className="max-w-32 truncate text-sm font-bold text-white sm:max-w-44 sm:text-base"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        {displayName}
      </span>
    </div>
  );

  return (
    <ControllerShell
      showBrand={false}
      showTagline={false}
      headerCenter={centerPill}
      headerRight={onOpenSettings ? <SettingsGearButton onClick={onOpenSettings} /> : undefined}
      bayClassName="grid min-h-0 flex-1 grid-cols-[minmax(160px,1fr)_minmax(56px,76px)_minmax(204px,1.15fr)] items-stretch gap-2.5 md:grid-cols-[minmax(190px,1fr)_minmax(76px,96px)_minmax(236px,1.15fr)] md:gap-4"
    >
      {/* recenter side */}
      <div className="flex min-h-0 flex-col items-center justify-between rounded-[18px] border border-[#232842] bg-[#0D1117] px-3 py-3 md:px-5 md:py-4">
        <div aria-hidden="true" className="flex w-full max-w-[168px] flex-col gap-1.5 opacity-60">
          {Array.from({ length: 6 }).map((_, idx) => (
            <span key={idx} className="h-0.5 w-full rounded-full bg-[#232842]" />
          ))}
        </div>

        <button
          type="button"
          disabled={disabled}
          onPointerDown={() => setRecenterPressed(true)}
          onPointerUp={() => setRecenterPressed(false)}
          onPointerLeave={() => setRecenterPressed(false)}
          onPointerCancel={() => setRecenterPressed(false)}
          onClick={onRecenter}
          aria-label="Recenter aim"
          style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          className={`flex min-h-16 min-w-[140px] touch-manipulation items-center justify-center rounded-full border-2 border-[#14D9B5] bg-[#121526] px-5 text-sm font-bold tracking-widest text-[#14D9B5] uppercase shadow-[0_4px_0_#0A5A4E,0_0_18px_rgba(20,217,181,0.18)] transition-transform duration-150 hover:bg-[#14D9B5]/10 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#52F2D4] disabled:cursor-not-allowed disabled:opacity-45 md:min-w-[156px] md:px-6 md:text-base ${
            recenterPressed ? "translate-y-0.5 scale-[0.97]" : ""
          }`}
        >
          RECENTER
        </button>

        <MicroVentGrid cols={6} rows={3} />
      </div>

      {/* center divider */}
      <div
        aria-hidden="true"
        className="flex min-h-0 flex-col items-center justify-center gap-2 rounded-[18px] border border-[#232842] bg-[#121526] px-2 py-4 shadow-inner"
      >
        {Array.from({ length: 10 }).map((_, idx) => (
          <span key={idx} className="h-0.5 w-7 rounded-full bg-[#232842] md:w-10" />
        ))}
      </div>

      {/* fire button side */}
      <div className="flex min-h-0 items-center justify-center rounded-[18px] border border-[#232842] bg-[#0D1117] p-2 md:p-3">
        <div className="relative grid aspect-square size-[184px] shrink-0 place-items-center rounded-full border border-[#232842] bg-[#090C13] p-3 shadow-inner md:size-[218px] md:p-3.5">
          {/* mint arc around fire button */}
          <svg
            viewBox="0 0 220 220"
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 size-full transition-opacity duration-150 ${
              firePressed ? "opacity-100 drop-shadow-[0_0_8px_rgba(20,217,181,0.85)]" : "opacity-90"
            }`}
          >
            <path
              d="M 22 152 A 103 103 0 0 1 112 7"
              fill="none"
              stroke="#14D9B5"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="127" cy="9" r="3.5" fill="#52F2D4" />
          </svg>

          <button
            type="button"
            disabled={disabled}
            onPointerDown={() => setFirePressed(true)}
            onPointerUp={() => setFirePressed(false)}
            onPointerLeave={() => setFirePressed(false)}
            onPointerCancel={() => setFirePressed(false)}
            onClick={onFire}
            aria-label="Fire action"
            className={`relative flex aspect-square size-full min-h-12 min-w-12 touch-manipulation flex-col items-center justify-center rounded-full border-4 border-[#14D9B5]/80 transition-transform duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#52F2D4] disabled:cursor-not-allowed disabled:opacity-45 ${
              firePressed ? "scale-[0.95]" : "hover:scale-[1.01]"
            }`}
            style={{
              backgroundColor: slot.hex,
              boxShadow: firePressed
                ? `inset 0 4px 14px rgba(13,17,23,0.45), 0 0 24px ${slot.hex}55`
                : `0 6px 0 rgba(13,17,23,0.85), 0 0 22px ${slot.hex}40`,
            }}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-full border-2 border-[#0D1117]/75"
            />
            <span className="mb-1.5 flex items-center justify-center">
              <PlayerShapeMark shape={slot.shape} color="#0D1117" sizeClass="size-3.5" />
            </span>
            <span
              className="text-3xl font-bold leading-none tracking-wider text-[#0D1117] uppercase md:text-4xl"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              FIRE
            </span>
          </button>
        </div>
      </div>
    </ControllerShell>
  );
}
