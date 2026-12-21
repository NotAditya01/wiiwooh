import type { CSSProperties } from "react";
import { ControllerShell } from "./ControllerShell";
import {
  clampDeadZone,
  clampSensitivity,
  DEFAULT_DEAD_ZONE,
  DEFAULT_SENSITIVITY,
  formatDeadZone,
  formatSensitivity,
  getPlayerSlot,
  MAX_DEAD_ZONE,
  MAX_SENSITIVITY,
  MIN_DEAD_ZONE,
  MIN_SENSITIVITY,
  sliderPercent,
} from "./controllerParts";
import type { PlayerColor } from "./joinUtils";

export type SettingsScreenProps = {
  playerName?: string;
  playerColor?: PlayerColor;
  sensitivity: number;
  deadZone?: number;
  invertX?: boolean;
  invertY?: boolean;
  onSensitivityChange: (value: number) => void;
  onDeadZoneChange?: (value: number) => void;
  onInvertXChange?: (value: boolean) => void;
  onInvertYChange?: (value: boolean) => void;
  onResetDefaults?: () => void;
  onDone: () => void;
};

function SliderTicks({ count = 11 }: { count?: number }) {
  const items: number[] = [];
  for (let i = 0; i < count; i += 1) {
    items.push(i);
  }
  return (
    <div aria-hidden="true" className="-mt-2 flex justify-between px-3">
      {items.map((idx) => (
        <span key={idx} className="h-1.5 w-0.5 rounded-full bg-[#7D859E]/55" />
      ))}
    </div>
  );
}

function AxisSwitchRow({
  label,
  checked,
  onToggle,
}: {
  label: string;
  checked: boolean;
  onToggle?: (next: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onToggle?.(!checked)}
      className="flex min-h-12 w-full touch-manipulation items-center justify-between gap-3 rounded-xl border border-[#232842] bg-[#121526] px-3.5 py-2 text-left transition-colors duration-150 hover:border-[#7D859E]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5]"
    >
      <span
        className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
        style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
      >
        {label}
      </span>

      <span className="flex items-center gap-3">
        <span
          className={`text-xs font-bold tracking-wider uppercase ${
            checked ? "text-[#14D9B5]" : "text-[#7D859E]"
          }`}
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {checked ? "ON" : "OFF"}
        </span>

        <span
          aria-hidden="true"
          className="relative flex h-8 w-16 items-center rounded-lg border border-[#232842] bg-[#0D1117] p-1"
        >
          <span
            className={`flex h-6 w-7 items-center justify-center gap-0.5 rounded-md transition-transform duration-150 ${
              checked
                ? "translate-x-7 bg-[#14D9B5] text-[#0D1117] shadow-[0_0_10px_rgba(20,217,181,0.45)]"
                : "translate-x-0 bg-[#7D859E] text-[#121526]"
            }`}
          >
            <span className="h-3 w-0.5 rounded-full bg-current" />
            <span className="h-3 w-0.5 rounded-full bg-current" />
            <span className="h-3 w-0.5 rounded-full bg-current" />
          </span>
        </span>
      </span>
    </button>
  );
}

export function SettingsScreen({
  playerName = "Maya",
  playerColor = "sky",
  sensitivity,
  deadZone = DEFAULT_DEAD_ZONE,
  invertX = false,
  invertY = false,
  onSensitivityChange,
  onDeadZoneChange,
  onInvertXChange,
  onInvertYChange,
  onResetDefaults,
  onDone,
}: SettingsScreenProps) {
  const slot = getPlayerSlot(playerColor);
  const displayName = (playerName.trim() || "Player").toUpperCase();
  const safeSensitivity = clampSensitivity(sensitivity);
  const safeDeadZone = clampDeadZone(deadZone);

  const sensitivityStyle = {
    "--slider-fill": sliderPercent(safeSensitivity, MIN_SENSITIVITY, MAX_SENSITIVITY),
  } as CSSProperties;

  const deadZoneStyle = {
    "--slider-fill": sliderPercent(safeDeadZone, MIN_DEAD_ZONE, MAX_DEAD_ZONE),
  } as CSSProperties;

  const handleReset = () => {
    if (onResetDefaults) {
      onResetDefaults();
      return;
    }
    onSensitivityChange(DEFAULT_SENSITIVITY);
    onDeadZoneChange?.(DEFAULT_DEAD_ZONE);
    onInvertXChange?.(false);
    onInvertYChange?.(false);
  };

  return (
    <ControllerShell
      title="CONTROLLER SETTINGS"
      showTagline={false}
      headerRight={
        <span
          className="text-[11px] font-bold tracking-widest text-[#7D859E] uppercase sm:text-xs"
          style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
        >
          {slot.label} / {displayName}
        </span>
      }
    >
      <div className="flex h-full w-full flex-col justify-between gap-2.5 sm:gap-3">
        <div className="grid min-h-0 flex-1 grid-cols-2 items-center gap-4 sm:gap-6">
          <div className="flex flex-col justify-center gap-2 border-r border-[#232842] pr-4 sm:gap-3 sm:pr-6">
            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="controller-sensitivity-slider"
                  className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  SENSITIVITY
                </label>
                <span
                  className="text-sm font-bold text-[#14D9B5] sm:text-base"
                  style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
                >
                  {formatSensitivity(safeSensitivity)}
                </span>
              </div>
              <input
                id="controller-sensitivity-slider"
                type="range"
                min={MIN_SENSITIVITY}
                max={MAX_SENSITIVITY}
                step={0.1}
                value={safeSensitivity}
                style={sensitivityStyle}
                aria-valuetext={formatSensitivity(safeSensitivity)}
                onChange={(e) => onSensitivityChange(clampSensitivity(Number(e.target.value)))}
                className="wiiwooh-slider"
              />
              <SliderTicks count={11} />
            </div>

            <div>
              <div className="flex items-baseline justify-between">
                <label
                  htmlFor="controller-deadzone-slider"
                  className="text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  DEAD ZONE
                </label>
                <span
                  className="text-sm font-bold text-[#14D9B5] sm:text-base"
                  style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
                >
                  {formatDeadZone(safeDeadZone)}
                </span>
              </div>
              <input
                id="controller-deadzone-slider"
                type="range"
                min={MIN_DEAD_ZONE}
                max={MAX_DEAD_ZONE}
                step={1}
                value={safeDeadZone}
                style={deadZoneStyle}
                aria-valuetext={formatDeadZone(safeDeadZone)}
                onChange={(e) => onDeadZoneChange?.(clampDeadZone(Number(e.target.value)))}
                className="wiiwooh-slider"
              />
              <SliderTicks count={11} />
            </div>
          </div>

          <div className="flex flex-col justify-center gap-2.5 sm:gap-3">
            <span
              className="text-[11px] font-bold tracking-widest text-[#7D859E] uppercase sm:text-xs"
              style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            >
              AXIS DIRECTION
            </span>
            <AxisSwitchRow label="INVERT X" checked={invertX} onToggle={onInvertXChange} />
            <AxisSwitchRow label="INVERT Y" checked={invertY} onToggle={onInvertYChange} />
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#232842] pt-2.5 sm:gap-5 sm:pt-3">
          <button
            type="button"
            onClick={handleReset}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="min-h-12 w-full touch-manipulation rounded-xl border border-[#232842] bg-[#121526] px-4 text-xs font-bold tracking-wider text-white uppercase shadow-[0_3px_0_#090C14] transition-colors duration-150 hover:border-[#7D859E]/70 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5] sm:text-sm"
          >
            RESET DEFAULTS
          </button>

          <button
            type="button"
            onClick={onDone}
            style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
            className="min-h-12 w-full touch-manipulation rounded-xl bg-gradient-to-b from-[#6657FF] to-[#4B3BEB] px-4 text-xs font-bold tracking-wider text-white uppercase shadow-[0_3px_0_#2F24A8] transition-opacity duration-150 hover:opacity-95 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14D9B5] sm:text-sm"
          >
            DONE
          </button>
        </div>
      </div>
    </ControllerShell>
  );
}
