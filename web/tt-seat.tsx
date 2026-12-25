"use client";
import { useState } from "react";
import { Check } from "lucide-react";
type Choice = { seat: string; price: number };
type Props = {
  title?: string;
  showtime?: string;
  unavailable?: string[];
  prices?: [number, number, number, number];
  onReserve?: (choice: Choice, previous?: Choice) => Promise<void>;
};
export default function Seat({
  title = "Night Shift",
  showtime = "Sat 18 Sep · 7:30 PM",
  unavailable = ["A2", "B1", "B6", "C5", "D4"],
  prices = [40, 40, 24, 24],
  onReserve,
}: Props) {
  const [seat, choose] = useState(""),
    [reserved, hold] = useState<Choice>(),
    [mode, set] = useState<"map" | "saving" | "error" | "ticket">("map");
  const row = "ABCD".indexOf(seat[0]);
  const price = prices[row],
    busy = mode === "saving",
    taken = unavailable.includes(seat);
  async function reserve() {
    if (!seat || busy || taken) return;
    const choice = { seat, price };
    set("saving");
    try {
      await onReserve?.(choice, reserved);
      hold(choice);
      set("ticket");
    } catch {
      set("error");
    }
  }
  return (
    <div className="ttseat">
      <style>{`
        .ttseat {
          container-type: inline-size;
          width: 100%;
          font:
            14px/1.4 var(--font-sans, system-ui,
            sans-serif);
          color: var(--card-foreground, #211e2b);
          background-color: var(--card, transparent);
        }
        .ttseat * {
          box-sizing: border-box;
        }
        .ttseat .venue {
          display: grid;
          grid-template-columns: 1.45fr 1fr;
          background: var(--card, white);
          border: 1px solid var(--border, #dedde6);
          border-radius: var(--radius, 22px);
          overflow: hidden;
        }
        .ttseat .house {
          background:
            radial-gradient(ellipse 75% 61% at 50% -10%, #664c95, transparent), #1b1925;
          color: #fcfaff;
          text-align: center;
          padding: 28px 16px;
        }
        .ttseat .arch {
          height: 35px;
          border-top: 3px solid var(--border, #efe9ff);
          border-radius: 50%;
          width: 86%;
          margin: 0 auto 18px;
          padding-top: 12px;
          letter-spacing: 0.24em;
          text-transform: uppercase;
          font-size: 10px;
          color: #d6cee9;
          filter: drop-shadow(0 1px 5px #b492ff);
        }
        .ttseat .row {
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 6px;
          max-width: 330px;
          margin: 9px auto;
        }
        .ttseat button {
          font: inherit;
          cursor: pointer;
          color: inherit;
          background: none;
          border: 0;
        }
        .ttseat button:focus-visible {
          outline: 3px solid #508dff;
          outline-offset: 2px;
        }
        .ttseat .row button {
          padding: 0;
          min-width: 0;
          font-size: 12px;
          min-height: 36px;
          aspect-ratio: 1.15;
          background: var(--primary, #3b3749);
          color:var(--primary-foreground,#fcfaff);
          border-radius: 10px 10px 6px 6px;
          box-shadow: inset 0 -4px #ffffff18;
          border: 1px solid #575162;
          transition:
            transform 0.18s,
            background 0.18s;
        }
        .ttseat .row button:hover:enabled {
          transform: translateY(-2px);
          background: var(--primary, #534971);
        }
        .ttseat .row button:disabled {
          cursor: default;opacity:1;
        }
        .ttseat .row button.blocked {
          background: var(--primary, #262331);
          color: var(--primary-foreground, #b6afc6);
          text-decoration: line-through;
          border-color: transparent;
          box-shadow: none;
        }
        .ttseat .row button.selected:enabled,
        .ttseat .row button.selected {
          background: var(--muted, #d4c1ff);
          color: var(--foreground, #1e1637);
          font-weight: 700;
          box-shadow: inset 0 -4px #a789e2;
        }
        .ttseat .tier {
          margin: 18px 0 7px;
          font-size: 12px;
          color: #cec8de;
        }
        .ttseat .key {
          font-size: 12px;
          color: #cbc5da;
          margin-top: 20px;
          display: flex;
          justify-content: center;
          gap: 18px;
        }
        .ttseat .info {
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .ttseat .info strong {
          font:
            normal 34px/1.05 Georgia,
            serif;
          letter-spacing: -1.7px;
        }
        .ttseat .info small {
          color: var(--muted-foreground, #655e78);
          font-size: 13px;
        }
        .ttseat .info b {
          font-size: 18px;
          letter-spacing: -0.5px;
        }
        .ttseat .info .stub {
          margin: 13px 0 auto;
          padding: 19px 0;
          border-top: 1px dashed var(--border, #ccc9d2);
        }
        .ttseat .stub span {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 13px;
          color: var(--foreground, #564097);
          margin-bottom: 7px;
        }
        .ttseat .info button {
          font-weight: 600;
          background: var(--primary, #24212f);
          color: var(--primary-foreground, white);
          border-radius: var(--radius, 12px);
          width: 100%;
          min-height: 46px;
          padding: 10px;
        }
        .ttseat .info button:disabled {
          background: var(--muted, #edeaf3);
          color: var(--muted-foreground, #625d6c);
          cursor: default;opacity:1;
        }
        .ttseat .info button.link {
          color: var(--foreground, #40355b);
          background: transparent;
          text-decoration: underline;
        }
        .ttseat [role="alert"] {
          color: var(--foreground, #9e2734);
        }
        @container (max-width:600px) {
          .ttseat .venue {
            grid-template-columns: 1fr;
          }
          .ttseat .house {
            padding: 18px 12px;
          }
          .ttseat .row {
            gap: 4px;
          }
          .ttseat .info {
            padding: 16px;
            gap: 4px;
          }
          .ttseat .info strong {
            font-size: 26px;
          }
          .ttseat .info .stub {
            margin-top: 6px;
            padding: 10px 0;
          }
          .ttseat .tier {
            margin-top: 10px;
          }
          .ttseat .key {
            margin-top: 12px;
          }
          .ttseat .arch {
            margin-bottom: 8px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ttseat .row button {
            transition: none;
          }
        }

.ttseat :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttseat,.ttseat *,.ttseat *::before,.ttseat *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="venue">
        <div className="house">
          <div className="arch">Stage</div>
          {Array.from("ABCD", (letter, i) => (
            <div key={letter}>
              {(i === 0 || prices[i - 1] !== prices[i]) && (
                <div className="tier">${prices[i]} per seat</div>
              )}
              <div className="row">
                {Array.from({ length: 6 }, (_, n) => {
                  const id = letter + (n + 1),
                    blocked =
                      unavailable.includes(id) &&
                      !(mode === "ticket" && reserved?.seat === id);
                  return (
                    <button
                      type="button"
                      key={id}
                      disabled={blocked || busy || mode === "ticket"}
                      className={
                        blocked ? "blocked" : seat === id ? "selected" : ""
                      }
                      aria-pressed={seat === id}
                      title={blocked ? "Taken" : id + " · $" + prices[i]}
                      onClick={() => {
                        choose(id);
                        set("map");
                      }}
                    >
                      {id}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div className="key">
            <span>
              <s aria-hidden>AA</s> Taken
            </span>
            <span>
              <i style={{ color: "#d4c1ff" }}>●</i> Selected
            </span>
          </div>
        </div>
        <div className="info">
          <small>Studio 9</small>
          <strong>{title}</strong>
          <small>{showtime}</small>
          <div className="stub" role="status">
            {mode === "ticket" && reserved ? (
              <>
                <span>
                  <Check size={16} />
                  {onReserve ? "Reserved" : "Demo reservation"}
                </span>
                <b>
                  Seat {reserved.seat} · ${reserved.price}
                </b>
              </>
            ) : seat ? (
              <>
                <b>
                  Row {seat[0]} · Seat {seat.slice(1)}
                </b>
                <div>1 ticket · ${price}</div>
              </>
            ) : (
              <>
                <b>Pick a seat</b>
                <div>Choose a seat to see your total.</div>
              </>
            )}
          </div>
          {(mode === "error" || (taken && mode !== "ticket")) && (
            <div role="alert">
              {taken
                ? "That seat is taken. Choose another."
                : "Reservation failed. Please try again."}
            </div>
          )}
          {mode === "ticket" ? (
            <button type="button" onClick={() => set("map")}>
              Change seat
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={!seat || busy || taken}
                onClick={reserve}
              >
                {busy
                  ? "Reserving…"
                  : seat
                    ? (reserved ? "Update" : "Reserve") + " · $" + price
                    : "Select a seat"}
              </button>
              {reserved && (
                <button
                  type="button"
                  className="link"
                  disabled={busy}
                  onClick={() => {
                    choose(reserved.seat);
                    set("ticket");
                  }}
                >
                  Keep {reserved.seat} · ${reserved.price}
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
