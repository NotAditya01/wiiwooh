import { ControllerShell } from "./ControllerShell";
import { formatRetryLabel, MicroVentGrid } from "./controllerParts";

export type ControllerStatus = "disconnected" | "reconnecting" | "kicked";

export type StatusScreenProps = {
  status: ControllerStatus;
  roomCode: string;
  retryAttempt?: number;
  maxRetries?: number;
  onReconnect?: () => void;
  onJoinAnotherRoom: () => void;
};

function StatusEmblem({ status }: { status: ControllerStatus }) {
  const isReconnecting = status === "reconnecting";
  const ringBorder = isReconnecting ? "border-[#5B4BFF] text-[#6657FF]" : "border-[#EF4444] text-[#EF4444]";
  const ringShadow = isReconnecting
    ? "shadow-[0_0_24px_rgba(91,75,255,0.28)]"
    : "shadow-[0_0_24px_rgba(239,68,68,0.24)]";

  return (
    <div className="flex h-full max-h-[256px] flex-col items-center justify-center gap-3 rounded-2xl border border-[#232842] bg-[#121526] px-4 py-4">
      <div className="rounded-full border border-[#232842] bg-[#090C13]/85 p-2 shadow-inner">
        <div
          className={`grid size-24 place-items-center rounded-full border-4 bg-[#0D1117] sm:size-26 ${ringBorder} ${ringShadow}`}
        >
        {status === "disconnected" && (
          <svg
            viewBox="0 0 24 24"
            className="size-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12.55a11 11 0 0 1 14.08 0" />
            <path d="M1.42 9a16 16 0 0 1 21.16 0" />
            <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
            <circle cx="12" cy="20" r="1.1" fill="currentColor" stroke="none" />
            <line x1="3" y1="3" x2="21" y2="21" />
          </svg>
        )}

        {status === "reconnecting" && (
          <svg
            viewBox="0 0 24 24"
            className="wiiwooh-spin size-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 1 1-2.64-6.36" />
            <polyline points="21 3 21 9 15 9" />
          </svg>
        )}

        {status === "kicked" && (
          <svg
            viewBox="0 0 24 24"
            className="size-11"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <line x1="5.6" y1="5.6" x2="18.4" y2="18.4" />
          </svg>
        )}
      </div>
      </div>

      <MicroVentGrid cols={5} rows={3} />
    </div>
  );
}

export function StatusScreen({
  status,
  roomCode,
  retryAttempt = 2,
  maxRetries = 5,
  onReconnect,
  onJoinAnotherRoom,
}: StatusScreenProps) {
  const cleanRoom = roomCode.trim().toUpperCase() || "----";

  const pillText =
    status === "disconnected"
      ? "ROOM LINK OFF"
      : status === "reconnecting"
        ? formatRetryLabel(retryAttempt, maxRetries)
        : "REMOVED BY HOST";

  const pillDot =
    status === "reconnecting" ? "wiiwooh-pulse-dot bg-[#6657FF]" : "bg-[#EF4444]";

  const heading =
    status === "disconnected"
      ? "CONNECTION LOST"
      : status === "reconnecting"
        ? "RECONNECTING..."
        : "YOU WERE REMOVED";

  const description =
    status === "disconnected"
      ? `Room ${cleanRoom} stopped responding. Check your Wi-Fi before reconnecting.`
      : status === "reconnecting"
        ? `Keep this screen open while your controller reconnects to ${cleanRoom}.`
        : `The host removed you from ${cleanRoom}. Use a different room code to play again.`;

  return (
    <ControllerShell
      title="CONNECTION STATUS"
      showTagline={false}
      headerRight={
        <span
          className="text-[11px] font-bold tracking-widest text-white uppercase sm:text-xs"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          ROOM {cleanRoom}
        </span>
      }
    >
      <div className="grid h-full w-full grid-cols-[152px_1fr] items-center gap-4 md:grid-cols-[208px_1fr] md:gap-7">
        <StatusEmblem status={status} />

        <div className="flex min-w-0 flex-col items-start justify-center gap-2.5 md:gap-3">
          <span
            role="status"
            aria-live="polite"
            style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#232842] bg-[#121526] px-3 py-1.5 text-[11px] font-bold tracking-wider text-white uppercase"
          >
            <span className={`size-2 rounded-full ${pillDot}`} />
            {pillText}
          </span>

          <h1
            className="text-2xl font-bold leading-tight tracking-tight text-white uppercase md:text-3xl"
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
          >
            {heading}
          </h1>

          <p className="max-w-lg text-sm leading-snug text-[#7D859E] md:text-base">
            {description}
          </p>

          {status === "disconnected" ? (
            <div className="mt-1 grid w-full grid-cols-[0.82fr_1.18fr] gap-2.5 md:grid-cols-2 md:gap-3.5">
              <button
                type="button"
                disabled={!onReconnect}
                onClick={onReconnect}
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="min-h-12 w-full touch-manipulation whitespace-nowrap rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-3 text-xs font-bold tracking-wider text-white uppercase shadow-[0_3px_0_#2F24A8] transition-opacity duration-150 hover:opacity-95 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5] disabled:cursor-not-allowed disabled:opacity-45 md:px-5 md:text-sm"
              >
                RECONNECT
              </button>

              <button
                type="button"
                onClick={onJoinAnotherRoom}
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                className="min-h-12 w-full touch-manipulation whitespace-nowrap rounded-xl border border-[#232842] bg-[#121526] px-3 text-xs font-bold tracking-wider text-white uppercase shadow-[0_3px_0_#090C14] transition-colors duration-150 hover:border-[#7D859E]/70 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5] md:px-5 md:text-sm"
              >
                JOIN ANOTHER ROOM
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onJoinAnotherRoom}
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              className="mt-1 min-h-12 w-full touch-manipulation whitespace-nowrap rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-5 text-xs font-bold tracking-wider text-white uppercase shadow-[0_3px_0_#2F24A8] transition-opacity duration-150 hover:opacity-95 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5] md:text-sm"
            >
              JOIN ANOTHER ROOM
            </button>
          )}
        </div>
      </div>
    </ControllerShell>
  );
}
