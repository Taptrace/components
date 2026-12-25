"use client";
import { useLayoutEffect, useRef, useState } from "react";
type Props = {
  initialDate?: Date;
  weekStartsOn?: 0 | 1;
  locale?: string;
  onConfirm?: (value: Date) => Promise<void>;
};
export default function Month({
  initialDate = new Date(2027, 1, 8),
  weekStartsOn = 1,
  locale = "en-GB",
  onConfirm,
}: Props) {
  const [date, set] = useState(
    () =>
      new Date(
        initialDate.getFullYear(),
        initialDate.getMonth(),
        initialDate.getDate(),
      ),
  );
  const [state, status] = useState<"ready" | "saving" | "saved" | "failed">(
    "ready",
  );
  const root = useRef<HTMLDivElement>(null);
  const year = date.getFullYear(),
    month = date.getMonth(),
    day = date.getDate();
  const format = (d: Date, options: Intl.DateTimeFormatOptions) =>
    d.toLocaleDateString(locale, options);
  const long = format(date, { day: "numeric", month: "long", year: "numeric" });
  const count = new Date(year, month + 1, 0).getDate(),
    start = (new Date(year, month, 1).getDay() + 7 - weekStartsOn) % 7;
  const change = (next: Date, focus = false) => {
    if (state === "saving") return;
    set(next);
    status("ready");
    shouldFocus.current = focus;
  };
  const shouldFocus = useRef(false);
  useLayoutEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    root.current
      ?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      ?.focus();
  }, [date]);
  function shift(offset: number, focus = false) {
    change(
      new Date(
        year,
        month + offset,
        Math.min(day, new Date(year, month + offset + 1, 0).getDate()),
      ),
      focus,
    );
  }
  async function confirm() {
    status("saving");
    try {
      await onConfirm?.(new Date(date));
      status("saved");
    } catch {
      status("failed");
    }
  }
  return (
    <div className="tempoDate" ref={root}>
      <style>{`
        .tempoDate {
          width: min(100%, 710px);
          margin: auto;
          container-type: inline-size;
          color: var(--card-foreground, #23231f);
          font:
            14px/1.4 var(--font-sans, system-ui,
            sans-serif);
          background-color: var(--card, transparent);
        }
        .tempoDate * {
          box-sizing: border-box;
        }
        .tempoDate .paper {
          display: grid;
          grid-template-columns: 36% 1fr;
          border: 1px solid var(--border, #e5e5df);
          border-radius: var(--radius, 22px);
          background: var(--card, white);
          overflow: hidden;
          box-shadow: 0 9px 23px #18120709;
        }
        .tempoDate .leaf {
          background: var(--muted, #ffe468);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 26px;
          position: relative;
          isolation: isolate;
        }
        .tempoDate .leaf:before {
          content: "";
          position: absolute;
          inset: 55% 0 0;
          z-index: -1;
          background: repeating-radial-gradient(
            ellipse at 120% 150%,
            transparent 0 6px,
            #bd780b42 7px 8px,
            transparent 9px 11px
          );
        }
        .tempoDate .leaf strong {
          font-size: 19px;
          letter-spacing: -0.6px;
        }
        .tempoDate .leaf span {
          font-size: 14px;
          font-weight: 550;
        }
        .tempoDate .leaf b {
          display: block;
          font:
            normal 18cqw/0.95 Georgia,
            serif;
          letter-spacing: -0.08em;
          margin: 0 0 12px -0.04em;
        }
        .tempoDate .leaf small {
          font-size: 14px;
          color:var(--foreground, #514518);position:absolute;right:24px;top:30px;
        }
        .tempoDate .leaf div {
          animation: ttDateShow 0.2s ease-out;
        }
        @keyframes ttDateShow {
          from {
            opacity: 0.45;
            transform: translateY(5px);
          }
        }
        .tempoDate .dates {
          padding: 24px;
          min-width: 0;
        }
        .tempoDate .bar {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .tempoDate .bar b {
          margin-right: auto;
          font-size: 17px;
          letter-spacing: -0.5px;
        }
        .tempoDate button {
          display: grid;
          place-items: center;
          background: transparent;
          color: inherit;
          border: 0;
          border-radius: 50%;
          font: inherit;
          cursor: pointer;
          padding: 0;
          min-width: 0;
          min-height: 34px;
        }
        .tempoDate .bar button {
          border: 1px solid var(--border, #e6e6e1);
          width: 34px;
          font-size: 22px;
        }
        .tempoDate button:hover {
          background: var(--muted, #f5f4ef);
        }
        .tempoDate button:focus-visible {
          outline: 2px solid #2355de;
          outline-offset: 1px;
        }
        .tempoDate .grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          gap: 4px 0;
          margin: 18px 0;
        }
        .tempoDate .grid span {
          font-size: 12px;
          color: var(--muted-foreground, #686968);
          margin-bottom: 6px;
        }
        .tempoDate .grid button {
          width: min(100%, 38px);
          aspect-ratio: 1;
          margin: auto;
          font-variant-numeric: tabular-nums;
        }
        .tempoDate .grid button[aria-pressed="true"] {
          background: var(--muted, #ffe468);
          color: var(--foreground, #14140a);
          font-weight: 700;
        }
        .tempoDate button.submit {
          border-radius: var(--radius, 12px);
          background: var(--primary, #20201f);
          color: var(--primary-foreground, white);
          width: 100%;
          min-height: 46px;
          padding: 7px 10px;
          font-weight: 550;
        }
        .tempoDate button:disabled {
          cursor: default;
        }
        .tempoDate .error {
          color: var(--foreground, #942620);
          margin-top: 8px;
        }
        @container (max-width:560px) {
          .tempoDate .paper {
            grid-template-columns: 1fr;
          }
          .tempoDate .leaf {
            padding: 18px;
            display: grid;
            grid-template-columns: 1fr auto;
          }
          .tempoDate .leaf small{position:static;align-self:center}
          .tempoDate .leaf div {
            grid-column: 1/-1;
            display: flex;
            align-items: center;
            gap: 14px;
            margin-top: 10px;
          }
          .tempoDate .leaf b {
            margin: 0;
            font-size: 54px;
          }
          .tempoDate .leaf:before {
            inset: 0 0 0 50%;
          }
          .tempoDate .dates {
            padding: 15px;
          }
          .tempoDate .grid button {
            min-height: 31px;
          }
          .tempoDate .bar b {
            font-size: 15px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .tempoDate .leaf div {
            animation: none;
          }
        }

.tempoDate :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.tempoDate,.tempoDate *,.tempoDate *::before,.tempoDate *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="paper">
        <div className="leaf">
          <strong>Tempo</strong>
          <small>{year}</small>
          <div key={+date}>
            <b>{String(day).padStart(2, "0")}</b>
            <span>
              {format(date, { weekday: "long", month: "long", day: "numeric" })}
            </span>
          </div>
        </div>
        <div className="dates">
          <div className="bar">
            <b aria-live="polite">
              {format(date, { month: "long", year: "numeric" })}
            </b>
            {[-1, 1].map((n) => (
              <button
                key={n}
                type="button"
                aria-label={n === 1 ? "Next month" : "Previous month"}
                disabled={state === "saving"}
                onClick={() => shift(n)}
              >
                {n === 1 ? "›" : "‹"}
              </button>
            ))}
          </div>
          <div
            className="grid"
            role="group"
            aria-label="Date. Use arrow keys to move."
          >
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i}>
                {format(new Date(2023, 0, 1 + weekStartsOn + i), {
                  weekday: "short",
                })}
              </span>
            ))}
            {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
              <button
                type="button"
                key={n}
                aria-pressed={day === n}
                tabIndex={day === n ? 0 : -1}
                style={n === 1 ? { gridColumn: start + 1 } : undefined}
                disabled={state === "saving"}
                onClick={() => change(new Date(year, month, n))}
                onKeyDown={(e) => {
                  const delta: Record<string, number> = {
                    ArrowRight: 1,
                    ArrowLeft: -1,
                    ArrowUp: -7,
                    ArrowDown: 7,
                  };
                  if (e.key === "PageUp" || e.key === "PageDown") {
                    e.preventDefault();
                    shift(e.key === "PageUp" ? -1 : 1, true);
                  } else if (delta[e.key]) {
                    e.preventDefault();
                    change(new Date(year, month, n + delta[e.key]), true);
                  }
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="submit"
            disabled={state === "saving" || state === "saved"}
            onClick={confirm}
            aria-live="polite"
          >
            {state === "saved"
              ? "Selected · " + long
              : state === "saving"
                ? "Saving…"
                : "Choose " + long}
          </button>
          {state === "failed" && (
            <div className="error" role="alert">
              Couldn’t save this date. Try again.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
