import { ControllerShell } from "./ControllerShell";
import {
  formatRoomCodeSpaced,
  getPlayerInitial,
  getPlayerSlot,
  PlayerLedBank,
  PlayerShapeMark,
  SettingsGearButton,
} from "./controllerParts";
import type { PlayerColor } from "./joinUtils";

export type LobbyWaitScreenProps = {
  roomCode: string;
  playerName: string;
  playerColor: PlayerColor;
  motionReady?: boolean;
  onOpenSettings?: () => void;
};

export function LobbyWaitScreen({
  roomCode,
  playerName,
  playerColor,
  motionReady = true,
  onOpenSettings,
}: LobbyWaitScreenProps) {
  const slot = getPlayerSlot(playerColor);
  const initial = getPlayerInitial(playerName);
  const displayName = (playerName.trim() || "Player").toUpperCase();
  const formattedRoom = formatRoomCodeSpaced(roomCode.trim() || "----");

  return (
    <ControllerShell
      title="ROOM LINKED"
      showTagline={false}
      headerRight={onOpenSettings ? <SettingsGearButton onClick={onOpenSettings} /> : undefined}
    >
      <div className="grid h-full w-full grid-cols-[172px_1fr] items-center gap-4 md:grid-cols-[224px_1fr] md:gap-7">
        <div className="flex h-full max-h-[256px] flex-col items-center justify-center gap-2.5 rounded-2xl border border-[#232842] bg-[#121526] px-3 py-3 md:gap-3 md:px-4">
          <div className="relative grid size-24 place-items-center rounded-2xl border border-[#232842] bg-[#0D1117] md:size-28">
            <div
              className="grid size-16 place-items-center rounded-full shadow-inner md:size-20"
              style={{ backgroundColor: slot.hex }}
            >
              <span
                className="text-3xl font-bold leading-none text-[#0D1117] md:text-4xl"
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              >
                {initial}
              </span>
            </div>
            <span className="absolute right-2 bottom-2 grid size-5 place-items-center rounded-md border border-[#232842] bg-[#121526]">
              <PlayerShapeMark shape={slot.shape} color={slot.hex} sizeClass="size-2.5" />
            </span>
          </div>

          <PlayerLedBank activeColor={playerColor} />

          <span
            className="text-xs font-bold tracking-widest uppercase"
            style={{
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
              color: slot.hex,
            }}
          >
            {slot.label}
          </span>
        </div>

        <div className="flex min-w-0 flex-col items-start justify-center gap-3 md:gap-3.5">
          <div className="flex flex-wrap items-center gap-2 md:gap-2.5">
            <div className="inline-flex items-center gap-3 rounded-xl border border-[#232842] bg-[#121526] px-3 py-1.5 md:px-3.5 md:py-2">
              <span className="text-[11px] font-semibold tracking-widest text-[#7D859E] uppercase">
                Room
              </span>
              <span
                className="text-sm font-bold tracking-widest text-white md:text-base"
                style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
              >
                {formattedRoom}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-xl border border-[#232842] bg-[#121526] px-3 py-1.5 md:px-3.5 md:py-2">
              <span
                className={`size-2.5 rounded-full ${
                  motionReady
                    ? "wiiwooh-pulse-dot bg-[#14D9B5] shadow-[0_0_8px_rgba(20,217,181,0.75)]"
                    : "bg-[#F59E0B] shadow-[0_0_8px_rgba(245,158,11,0.55)]"
                }`}
              />
              <span
                className="text-xs font-bold tracking-wider text-white uppercase"
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              >
                {motionReady ? "MOTION READY" : "MOTION PAUSED"}
              </span>
            </div>
          </div>

          <div className="min-w-0">
            <h1
              className="truncate text-3xl font-bold leading-none tracking-tight text-white uppercase md:text-5xl"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              {displayName}
            </h1>
            <p
              className="mt-2.5 text-lg font-bold leading-snug tracking-normal text-white uppercase md:mt-3 md:text-2xl"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              YOU&apos;RE IN.
              <br />
              <span className="text-[#CBD5E1]">WAITING FOR HOST</span>
            </p>
          </div>
        </div>
      </div>
    </ControllerShell>
  );
}
