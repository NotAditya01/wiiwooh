import type { ReactNode } from "react";
import "./controller.css";
import { WiiwoohLogoMark } from "./WiiwoohBrand";

type ControllerShellProps = {
  title?: string;
  step?: string;
  showTagline?: boolean;
  showBrand?: boolean;
  headerCenter?: ReactNode;
  headerRight?: ReactNode;
  bayClassName?: string;
  children: ReactNode;
};

function CornerScrew({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute hidden size-2 items-center justify-center rounded-full border border-[#232842] bg-[#0D1117] sm:flex ${className}`}
    >
      <span className="h-px w-1 bg-[#232842]" />
    </span>
  );
}

export function ControllerShell({
  title,
  step,
  showTagline = true,
  showBrand = true,
  headerCenter,
  headerRight,
  bayClassName,
  children,
}: ControllerShellProps) {
  const rightContent =
    headerRight ??
    (step ? (
      <span
        className="text-[11px] font-bold tracking-widest text-[#7D859E]"
        style={{ fontFamily: '"JetBrains Mono", ui-monospace, monospace' }}
      >
        PLAYER LINK / {step}
      </span>
    ) : null);

  return (
    <div
      className="flex h-dvh w-screen select-none items-center justify-center overflow-hidden bg-[#0D1117] p-1.5 sm:p-2"
      style={{ fontFamily: '"Inter", system-ui, sans-serif' }}
    >
      <div className="relative flex h-full max-h-[368px] w-full max-w-[828px] flex-col rounded-[22px] border border-[#232842] bg-[#121526] p-2 shadow-2xl sm:p-3">
        <CornerScrew className="top-1.5 left-1.5" />
        <CornerScrew className="top-1.5 right-1.5" />
        <CornerScrew className="bottom-1.5 left-1.5" />
        <CornerScrew className="right-1.5 bottom-1.5" />

        {/* Top Hardware Header */}
        <header className="relative mb-1.5 flex min-h-10 shrink-0 items-center justify-between gap-2 px-2.5 sm:mb-2">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            {showBrand && (
              <div className="flex shrink-0 items-center gap-2">
                <WiiwoohLogoMark className="size-6 shrink-0" />
                <span
                  className="text-sm font-bold tracking-tight text-white"
                  style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
                >
                  wiiwooh
                </span>
              </div>
            )}
            {title && (
              <span
                className="truncate text-xs font-bold tracking-wider text-white uppercase sm:text-sm"
                style={{ fontFamily: '"Plus Jakarta Sans", sans-serif' }}
              >
                {title}
              </span>
            )}
            {showBrand && showTagline && (
              <span className="hidden text-xs font-medium text-[#7D859E] sm:inline">
                Swing<span className="text-[#14D9B5]">.</span> Tilt
                <span className="text-[#14D9B5]">.</span> Play
                <span className="text-[#14D9B5]">.</span>
              </span>
            )}
          </div>

          {headerCenter && (
            <div className="pointer-events-auto absolute left-1/2 -translate-x-1/2">
              {headerCenter}
            </div>
          )}

          <div className="ml-auto flex shrink-0 items-center">{rightContent}</div>
        </header>

        {/* Main Body with Left/Right Grip Rails */}
        <div className="flex min-h-0 flex-1 items-stretch gap-2">
          <div
            aria-hidden="true"
            className="hidden w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-[#0D1117] py-3 sm:flex"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="h-0.5 w-2 rounded-full bg-[#232842]" />
            ))}
          </div>

          <main
            className={
              bayClassName ??
              "flex min-h-0 flex-1 items-center rounded-[16px] border border-[#232842] bg-[#0D1117] px-3 py-2 sm:px-4 sm:py-3"
            }
          >
            {children}
          </main>

          <div
            aria-hidden="true"
            className="hidden w-4 shrink-0 flex-col items-center justify-center gap-1.5 rounded-full border border-[#232842] bg-[#0D1117] py-3 sm:flex"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <span key={idx} className="h-0.5 w-2 rounded-full bg-[#232842]" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
