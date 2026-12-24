import { useState } from "react";
import { JoinScreen } from "../components/controller/JoinScreen";
import { MotionPermissionScreen } from "../components/controller/MotionPermissionScreen";
import { CalibrateScreen } from "../components/controller/CalibrateScreen";
import { RotateOverlay } from "../components/controller/RotateOverlay";
import { LobbyWaitScreen } from "../components/controller/LobbyWaitScreen";
import { PlayScreen } from "../components/controller/PlayScreen";
import { SettingsScreen } from "../components/controller/SettingsScreen";
import { StatusScreen } from "../components/controller/StatusScreen";
import {
  DEFAULT_DEAD_ZONE,
  DEFAULT_SENSITIVITY,
  PLAYER_SLOT_ORDER,
} from "../components/controller/controllerParts";
import type { PlayerColor } from "../components/controller/joinUtils";

type DevState =
  | "join"
  | "permission-not-asked"
  | "permission-granted"
  | "permission-denied"
  | "permission-unsupported"
  | "permission-unavailable"
  | "calibrate-waiting"
  | "calibrate-success"
  | "rotate"
  | "lobby-wait"
  | "play"
  | "settings"
  | "status-disconnected"
  | "status-reconnecting"
  | "status-kicked";

const STATES: { id: DevState; label: string }[] = [
  { id: "join", label: "Join" },
  { id: "permission-not-asked", label: "Perm: Ask" },
  { id: "permission-granted", label: "Perm: OK" },
  { id: "permission-denied", label: "Perm: Deny" },
  { id: "permission-unsupported", label: "Perm: Unsup" },
  { id: "permission-unavailable", label: "Perm: Unavail" },
  { id: "calibrate-waiting", label: "Cal: Wait" },
  { id: "calibrate-success", label: "Cal: OK" },
  { id: "rotate", label: "Rotate" },
  { id: "lobby-wait", label: "Lobby" },
  { id: "play", label: "Play" },
  { id: "settings", label: "Settings" },
  { id: "status-disconnected", label: "Disc." },
  { id: "status-reconnecting", label: "Reconn." },
  { id: "status-kicked", label: "Kicked" },
];

function getInitialDevState(): DevState {
  if (typeof window === "undefined") return "join";
  const param = new URLSearchParams(window.location.search).get("state");
  for (const item of STATES) {
    if (item.id === param) return item.id;
  }
  return "join";
}

function getInitialBarOpen(): boolean {
  if (typeof window === "undefined") return true;
  return new URLSearchParams(window.location.search).get("hideBar") !== "1";
}

function isCleanPreview(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("clean") === "1";
}

export default function DevControllerPage() {
  const [state, setState] = useState<DevState>(getInitialDevState);
  const [barOpen, setBarOpen] = useState<boolean>(getInitialBarOpen);
  const hideChrome = isCleanPreview();
  const [lastEvent, setLastEvent] = useState<string>("none");

  const [roomCode, setRoomCode] = useState("W7KP");
  const [playerName, setPlayerName] = useState("Maya");
  const [playerColor, setPlayerColor] = useState<PlayerColor>("sky");
  const [sensitivity, setSensitivity] = useState(DEFAULT_SENSITIVITY);
  const [deadZone, setDeadZone] = useState(DEFAULT_DEAD_ZONE);
  const [invertX, setInvertX] = useState(false);
  const [invertY, setInvertY] = useState(true);
  const [fireCount, setFireCount] = useState(0);
  const [recenterCount, setRecenterCount] = useState(0);
  const [retryAttempt, setRetryAttempt] = useState(2);
  const [settingsFrom, setSettingsFrom] = useState<"lobby-wait" | "play">("lobby-wait");

  return (
    <div className="relative">
      {state === "join" && (
        <JoinScreen
          initialRoomCode={roomCode}
          takenColors={["orange"]}
          onJoin={(payload) => {
            setRoomCode(payload.roomCode);
            setPlayerName(payload.name);
            setPlayerColor(payload.color);
            setLastEvent(`onJoin(${payload.roomCode}, ${payload.name}, ${payload.color})`);
          }}
        />
      )}

      {state.startsWith("permission-") && (
        <MotionPermissionScreen
          status={
            state.replace("permission-", "") as
              | "not-asked"
              | "granted"
              | "denied"
              | "unsupported"
              | "unavailable"
          }
          onEnableMotion={() => setLastEvent("onEnableMotion()")}
          onRetry={() => setLastEvent("onRetry()")}
          onContinue={() => setLastEvent("onContinue()")}
        />
      )}

      {state === "calibrate-waiting" && (
        <CalibrateScreen
          status="waiting"
          onCalibrate={() => setLastEvent("onCalibrate()")}
        />
      )}

      {state === "calibrate-success" && (
        <CalibrateScreen
          status="success"
          onCalibrate={() => setLastEvent("onCalibrate()")}
          onContinue={() => setLastEvent("onContinue()")}
        />
      )}

      {state === "lobby-wait" && (
        <LobbyWaitScreen
          roomCode={roomCode}
          playerName={playerName}
          playerColor={playerColor}
          motionReady
          onOpenSettings={() => {
            setLastEvent("onOpenSettings()");
            setSettingsFrom("lobby-wait");
            setState("settings");
          }}
        />
      )}

      {state === "play" && (
        <PlayScreen
          playerName={playerName}
          playerColor={playerColor}
          onFire={() => {
            const next = fireCount + 1;
            setFireCount(next);
            setLastEvent(`onFire(#${next})`);
          }}
          onRecenter={() => {
            const next = recenterCount + 1;
            setRecenterCount(next);
            setLastEvent(`onRecenter(#${next})`);
          }}
          onOpenSettings={() => {
            setLastEvent("onOpenSettings()");
            setSettingsFrom("play");
            setState("settings");
          }}
        />
      )}

      {state === "settings" && (
        <SettingsScreen
          playerName={playerName}
          playerColor={playerColor}
          sensitivity={sensitivity}
          deadZone={deadZone}
          invertX={invertX}
          invertY={invertY}
          onSensitivityChange={(val) => {
            setSensitivity(val);
            setLastEvent(`onSensitivityChange(${val.toFixed(1)})`);
          }}
          onDeadZoneChange={(val) => {
            setDeadZone(val);
            setLastEvent(`onDeadZoneChange(${val})`);
          }}
          onInvertXChange={(val) => {
            setInvertX(val);
            setLastEvent(`onInvertXChange(${val})`);
          }}
          onInvertYChange={(val) => {
            setInvertY(val);
            setLastEvent(`onInvertYChange(${val})`);
          }}
          onResetDefaults={() => {
            setSensitivity(DEFAULT_SENSITIVITY);
            setDeadZone(DEFAULT_DEAD_ZONE);
            setInvertX(false);
            setInvertY(false);
            setLastEvent("onResetDefaults()");
          }}
          onDone={() => {
            setLastEvent("onDone()");
            setState(settingsFrom);
          }}
        />
      )}

      {state === "status-disconnected" && (
        <StatusScreen
          status="disconnected"
          roomCode={roomCode}
          onReconnect={() => {
            setRetryAttempt(1);
            setLastEvent("onReconnect()");
            setState("status-reconnecting");
          }}
          onJoinAnotherRoom={() => {
            setLastEvent("onJoinAnotherRoom()");
            setState("join");
          }}
        />
      )}

      {state === "status-reconnecting" && (
        <StatusScreen
          status="reconnecting"
          roomCode={roomCode}
          retryAttempt={retryAttempt}
          maxRetries={5}
          onJoinAnotherRoom={() => {
            setLastEvent("onJoinAnotherRoom()");
            setState("join");
          }}
        />
      )}

      {state === "status-kicked" && (
        <StatusScreen
          status="kicked"
          roomCode={roomCode}
          onJoinAnotherRoom={() => {
            setLastEvent("onJoinAnotherRoom()");
            setState("join");
          }}
        />
      )}

      <RotateOverlay forceShow={state === "rotate"} />

      {/* dev switcher */}
      {hideChrome ? null : barOpen ? (
        <div className="fixed bottom-1.5 left-1/2 z-[60] flex max-w-[97vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-xl border border-[#232842] bg-[#0a0d14]/92 px-2 py-1 backdrop-blur">
          {STATES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setState(item.id)}
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                state === item.id
                  ? "bg-[#5B4BFF] text-white"
                  : "bg-[#121526] text-[#7D859E] hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
          <span className="mx-0.5 h-3 w-px bg-[#232842]" aria-hidden="true" />
          {PLAYER_SLOT_ORDER.map((color, idx) => (
            <button
              key={color}
              type="button"
              onClick={() => setPlayerColor(color)}
              className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold transition-colors ${
                playerColor === color
                  ? "bg-[#14D9B5] text-[#0D1117]"
                  : "bg-[#121526] text-[#7D859E] hover:text-white"
              }`}
            >
              P{idx + 1}
            </button>
          ))}
          <span className="ml-1 hidden font-mono text-[10px] text-[#14D9B5] lg:inline">
            {lastEvent}
          </span>
          <button
            type="button"
            onClick={() => setBarOpen(false)}
            className="ml-1 rounded-md border border-[#232842] bg-[#121526] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#7D859E] hover:text-white"
          >
            Hide
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setBarOpen(true)}
          className="fixed right-2 bottom-2 z-[60] rounded-lg border border-[#232842] bg-[#0a0d14]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#7D859E] backdrop-blur hover:text-white"
        >
          Dev
        </button>
      )}
    </div>
  );
}
