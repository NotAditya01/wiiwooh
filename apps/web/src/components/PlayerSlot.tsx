import type { SlotPlayer } from "../hooks/useHostRoom";
import { PLAYER_HEX } from "../theme/playerColors";

export default function PlayerSlot({ index, player }: { index: number; player?: SlotPlayer }) {
  const badge = `P${index + 1}`;

  if (!player) {
    return (
      <div className="flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-[18px] border-[1.5px] border-dashed border-white/12 bg-recess text-muted">
        <span className="text-xs font-semibold tracking-widest">{badge}</span>
        <div className="grid size-[72px] place-items-center rounded-full border-[1.5px] border-dashed border-white/12 text-2xl">+</div>
        <span className="text-sm font-medium">Scan to join</span>
      </div>
    );
  }

  // Socket payloads are typed rather than parsed, so fall back to the first palette entry if an unknown colour arrives.
  const hex = PLAYER_HEX[player.color] ?? PLAYER_HEX.orange;

  return (
    <div
      className="animate-join relative flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-[18px] border bg-surface p-5"
      style={{
        borderColor: `${hex}3d`,
        backgroundImage: `radial-gradient(80% 55% at 50% 36%, ${hex}24, transparent 72%)`,
      }}
    >
      <span className="absolute left-4 top-4 text-xs font-semibold tracking-widest" style={{ color: hex }}>
        {badge}
      </span>
      <div
        aria-hidden="true"
        className="grid size-[72px] place-items-center rounded-full text-[28px] font-bold leading-none text-bg"
        style={{
          background: hex,
          boxShadow: `0 0 0 1.5px ${hex}, 0 0 0 6px ${hex}26, 0 10px 30px -10px ${hex}b3`,
        }}
      >
        {player.name[0]?.toUpperCase()}
      </div>
      <span className="max-w-full truncate text-lg font-semibold tracking-[-0.01em]">{player.name}</span>
      <span
        className={`flex items-center gap-1.5 rounded-full bg-pill px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
          player.ready ? "text-ink" : "text-muted"
        }`}
      >
        <span
          aria-hidden="true"
          className={`size-1.5 rounded-full ${
            player.ready ? "bg-accent shadow-[0_0_8px_var(--color-accent)]" : "bg-muted/60"
          }`}
        />
        {player.ready ? "Ready" : "Joined"}
      </span>
    </div>
  );
}
