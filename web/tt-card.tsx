"use client";
import { useRef, useState, useEffect } from "react";
import {
  Snowflake,
  Sun,
  Wifi,
  Globe,
  Nfc,
  Banknote,
  LoaderCircle,
} from "lucide-react";

export default function CardControl({
  initialFrozen = false,
  ink,
  onEditing,
  lastFour = "0814",
  cardName = "Personal debit",
  onChange,
  simulateFailure = false,
}: {
  initialFrozen?: boolean;
  ink?: string;
  onEditing?: (busy: boolean) => void;
  lastFour?: string;
  cardName?: string;
  onChange?: (frozen: boolean) => Promise<void>;
  simulateFailure?: boolean;
}) {
  const [frozen, freeze] = useState(initialFrozen),
    [stage, set] = useState("idle");
  const [channels, allow] = useState([true, true, false]);
  const pending = useRef(false),
    failed = useRef(false),
    storage = "taptrace-demo-card-v1";
  useEffect(() => {
    if (!onChange)
      try {
        const saved = localStorage.getItem(storage);
        const flags = localStorage.getItem(storage + "-types");
        if (flags && /^[01]{3}$/.test(flags))
          allow([...flags].map((v) => v === "1"));
        if (saved !== null) freeze(saved === "1");
      } catch {}
  }, [onChange]);
  async function confirm() {
    if (pending.current) return;
    pending.current = true;
    set("pending");
    try {
      if (onChange) await onChange(!frozen);
      else {
        await new Promise((r) => setTimeout(r, 780));
        if (simulateFailure && !failed.current) {
          failed.current = true;
          throw Error();
        }
        try {
          localStorage.setItem(storage, frozen ? "0" : "1");
        } catch {}
      }
      freeze(!frozen);
      set("idle");
    } catch {
      set("error");
    } finally {
      pending.current = false;
    }
  }
  useEffect(() => {
    onEditing?.(stage !== "idle");
  }, [stage, onEditing]);
  const action = frozen ? "Unfreeze" : "Freeze";
  return (
    <div className={"ttflow tide" + (frozen ? " ice" : "")}><style>{styles}</style>
      <div className="split">
        <div className="cardface">
          <div
            className="plastic"
            style={
              ink
                ? {
                    background:
                      "linear-gradient(115deg," +
                      ink +
                      " 16%,transparent 128%),#bfcad0",
                  }
                : undefined
            }
            aria-hidden="true"
          >
            <svg viewBox="0 0 340 210" className="etch" fill="none">
              {Array.from({ length: 84 }, (_, i) => (
                <path
                  key={i}
                  stroke="currentColor"
                  strokeWidth=".65"
                  d={`M ${-160 + i * 4} 235 C ${-30 + i * 4} ${-170 + i * 6}, ${130 + i * 2} ${425 - i * 6}, ${310 + i * 2} -40`}
                />
              ))}
            </svg>
            <b>Forma</b>
            <Wifi size={22} className="signal" />
            <svg viewBox="0 0 40 30" className="chip">
              <rect width="40" height="30" rx="6" fill="currentColor" />
              <path
                d="M0 10H13L18 5V0M0 20H13L18 25V30M40 10H27L22 5V0M40 20H27L22 25V30M13 10V20M27 10V20"
                stroke="#61635c"
                strokeWidth=".65"
                fill="none"
              />
            </svg>
            <strong>•••• &nbsp;{lastFour}</strong>
            <i className="seal" />
            {frozen && (
              <span className="frost">
                <Snowflake size={16} />
                Frozen
              </span>
            )}
          </div>
          <div className="accountline">
            <b>{cardName}</b>
            <span>•••• {lastFour}</span>
          </div>
        </div>
        <div className="cardactions">
          <div aria-live="polite" className="cardcopy">
            <h2>{frozen ? "Card frozen" : "Card active"}</h2>
            <p>
              {stage === "error"
                ? "Couldn’t change your card. Try again."
                : stage === "confirm"
                  ? frozen
                    ? "Allow new purchases again?"
                    : "Pause new purchases on this card?"
                  : frozen
                    ? "New purchases are paused."
                    : !onChange && !channels.some(Boolean)
                      ? "All payment types are off."
                      : "Freeze temporarily if you misplace it."}
            </p>
          </div>
          {stage === "idle" ? (
            <button
              className="primary"
              type="button"
              onClick={() => set("confirm")}
            >
              {frozen ? <Sun size={18} /> : <Snowflake size={18} />}
              {action} card
            </button>
          ) : (
            <div className="pair">
              <button
                type="button"
                disabled={stage === "pending"}
                onClick={() => set("idle")}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={stage === "pending"}
                className="primary"
                onClick={confirm}
              >
                {stage === "pending" ? (
                  <LoaderCircle className="spin" aria-label="Updating" />
                ) : stage === "error" ? (
                  "Retry"
                ) : (
                  "Confirm"
                )}
              </button>
            </div>
          )}
          {!onChange && (
            <>
              <fieldset className="channels">
                <legend>Payment controls</legend>
                {["Online payments", "Contactless", "Cash withdrawals"].map(
                  (item, i) => (
                    <label key={item}>
                      {i === 0 ? (
                        <Globe size={16} />
                      ) : i === 1 ? (
                        <Nfc size={16} />
                      ) : (
                        <Banknote size={16} />
                      )}
                      {item}
                      <input
                        type="checkbox"
                        checked={!frozen && channels[i]}
                        disabled={frozen || stage !== "idle"}
                        onChange={() => {
                          const next = channels.map((v, k) =>
                            k === i ? !v : v,
                          );
                          allow(next);
                          try {
                            localStorage.setItem(
                              storage + "-types",
                              next.map(Number).join(""),
                            );
                          } catch {}
                        }}
                      />
                    </label>
                  ),
                )}
              </fieldset>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

const styles = `.ttflow {
  --ink: #131416;
  --soft: var(--muted-foreground, #656565);
  --accent: var(--ink);
  box-sizing: border-box;
  font:
    14px/1.4 var(--font-sans, "Inter Variable",
    Inter,
    system-ui,
    sans-serif);
  letter-spacing: -0.025em;
  color: var(--card-foreground, var(--ink));
  background: var(--card, white);
  width: min(100%, 850px);
  container: ttpanel / inline-size;
  padding: 24px;
  border-radius: var(--radius, 28px);
  box-shadow:
    0 24px 54px -19px #06112942,
    0 2px 6px #0000000a;
  text-align: left;
  overflow: hidden;
  isolation: isolate;
}
.ttflow * {
  box-sizing: border-box;
  margin: 0;
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
}
.ttflow :is(button, input) {
  border: none;
  background: none;
  min-width: 0;
  padding: 0;
}
.ttflow button,
.ttflow summary {
  cursor: pointer;
}
.ttflow :is(button, input, summary):focus-visible {
  outline: 3px solid #3884fc;
  outline-offset: 3px;
}
.ttflow button:disabled {
  opacity: 0.55;
  cursor: default;
}
.ttflow b,
.ttflow strong {
  font-weight: 650;
}
.ttflow h2 {
  font-size: 27px;
  font-weight: 650;
  letter-spacing: -0.05em;
  line-height: 1.12;
}
.ttflow p {
  font-size: 14px;
  color: var(--soft);
  margin-top: 9px;
}
.ttflow small,
.ttflow header,
.ttflow button,
.ttflow label,
.ttflow .pair,
.ttflow summary,
.ttflow .sum,
.ttflow form,
.ttflow .bagrow {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ttflow small {
  font-size: 12px;
  color: var(--soft);
  gap: 5px;
}
.ttflow header,
.ttflow .sum {
  justify-content: space-between;
}
.ttflow button {
  font-weight: 600;
  justify-content: center;
  min-height: 42px;
}
.ttflow .primary {
  background: var(--accent);
  color: white;
  min-height: 50px;
  width: 100%;
  border-radius: var(--radius, 16px);
  transition:
    transform 0.22s,
    filter 0.22s;
}
.ttflow button:active {
  transform: scale(0.976);
}
.ttflow .primary:hover {
  filter: brightness(1.16);
}
.ttflow .pair button {
  flex: 1;
}
.ttflow .spin {
  animation: ttspin 1s linear infinite;
}
@keyframes ttspin {
  to {
    transform: rotate(360deg);
  }
}
.ttflow.beans header b {
  font:
    bold 30px Georgia,
    serif;
  letter-spacing: -0.08em;
}
.ttflow.beans header span {
  color: var(--muted-foreground, #cb3f20);
}
.ttflow .bagrow {
  margin: 21px 0 25px;
  gap: 14px;
}
.ttflow .bagrow > b,
.ttflow label > b,
.ttflow summary svg:last-child,
.ttflow .option svg:last-child:not(:first-child) {
  margin-left: auto;
}
.ttflow .bagart {
  display: grid;
  place-items: center;
  background: radial-gradient(at 25% 15%, #fdfaf2, #e3dace);
  width: 74px;
  height: 80px;
  border-radius: var(--radius, 15px);
}
.ttflow .bagart div {
  position: relative;
  transform: rotate(-9deg);
  width: 42px;
  height: 58px;
  background:
    linear-gradient(
      100deg,
      #45220c33,
      transparent 11%,
      #fff2 25%,
      transparent 55%,
      #320c0140 96%
    ),
    #ba3922;
  box-shadow: 4px 6px 6px #3e210842;
  border-radius: 3px;
  color: #fff4d6;
  text-align: center;
  border-block: 4px double #6f281e55;
  padding-top: 5px;
}
.ttflow .bagart strong {
  font: bold 13px Georgia;
  letter-spacing: -0.08em;
}
.ttflow .bagart i {
  display: block;
  font: italic 16px Georgia;
  margin-top: 3px;
}
.ttflow fieldset {
  border: 0;
  padding: 0;
  min-width: 0;
}
.ttflow legend {
  font-weight: 600;
  margin-bottom: 8px;
}
.ttflow label {
  border: 1px solid var(--border, #e4e3df);
  min-height: 46px;
  padding: 8px 11px;
  border-radius: var(--radius, 12px);
  margin: 6px 0;
  cursor: pointer;
}
.ttflow label:has(:checked) {
  border-color: var(--ink);
  background: var(--muted, #faf9f7);
}
.ttflow input[type="radio"] {
  accent-color: var(--ink);
  width: 15px;
  height: 15px;
  appearance: auto;
}
.ttflow summary {
  padding: 14px 0;
  list-style: none;
  color: var(--muted-foreground, #53514d);
  font-size: 13px;
}
.ttflow summary::-webkit-details-marker {
  display: none;
}
.ttflow form {
  padding: 0 10px;
  background: var(--muted, #f6f5f2);
  border-radius: var(--radius, 9px);
  margin-bottom: 10px;
}
.ttflow form input {
  flex: 1;
}
.ttflow [role="alert"] {
  color: var(--foreground, #a62218);
  margin-bottom: 9px;
}
.ttflow .sum {
  padding: 17px 0;
  border-top: 1px solid var(--border, #e4e3df);
}
.ttflow .sum strong {
  font-size: 21px;
  letter-spacing: -0.05em;
}
.ttflow .finish {
  display: grid;
  justify-items: center;
  gap: 10px;
  padding: 36px 0;
}
.ttflow .view {
  position: relative;
  height: 244px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(#8abac5, #ffe1ad 63%, #fee7d5);
  transition: height 0.55s cubic-bezier(0.18, 0.85, 0.2, 1);
}
.ttflow .view b {
  display: flex;
  gap: 6px;
  position: absolute;
  left: 24px;
  top: 21px;
  color: var(--foreground, #143933);
  font-size: 18px;
  align-items: center;
}
.ttflow .sun {
  position: absolute;
  width: 85px;
  height: 85px;
  left: 60%;
  top: 20%;
  border-radius: 100%;
  background: var(--muted, #fffadd);
  box-shadow: 0 0 45px #ffebac;
  transition: transform 0.6s;
}
.ttflow .view i {
  position: absolute;
  inset: 20% -10% -30%;
  clip-path: polygon(
    0 60%,
    11% 46%,
    20% 47%,
    35% 20%,
    38% 23%,
    46% 12%,
    59% 34%,
    65% 30%,
    86% 54%,
    100% 52%,
    100% 100%,
    0 100%
  );
  background: linear-gradient(115deg, #829e92, #bac5a2);
  transition: transform 0.65s;
}
.ttflow .view i:nth-of-type(2) {
  inset: 32% -30% -49% -15%;
  background: #659184;
  transform: scaleX(-1);
}
.ttflow .view i:nth-of-type(3) {
  inset: 53% -20% -64% -50%;
  background: #326659;
  transform: rotate(4deg);
}
.ttflow .view i:nth-of-type(4) {
  inset: 65% -49% -75% -5%;
  background: #153f35;
  transform: rotate(-10deg);
}
.ttflow.step1 .view {
  height: 108px;
}
.ttflow.step1 .view b {
  color: #fff;
  text-shadow: 0 1px 5px #254439;
}
.ttflow.step2 .sun {
  transform: translate(-38px, -15px);
}
.ttflow.step2 .view i:nth-of-type(3) {
  transform: translateX(-20%);
}
.ttflow.trail section {
  padding: 23px;
  animation: ttappear 0.38s;
}
.ttflow.trail h2 {
  font:
    normal 30px/1.08 Georgia,
    serif;
  margin: 8px 0;
  letter-spacing: -0.045em;
}
.ttflow.trail .primary {
  margin-top: 20px;
}
.ttflow .option {
  width: 100%;
  justify-content: flex-start;
  padding: 0 13px;
  border-radius: var(--radius, 12px);
  background: var(--muted, #f5f7f5);
  margin-top: 8px;
}
.ttflow .option[aria-pressed="true"] {
  color: var(--foreground, #14392b);
  background: var(--muted, #d7eee3);
}
@keyframes ttappear {
  from {
    opacity: 0;
    transform: translateY(7px);
  }
}
@media (max-width: 420px) {
  .ttflow {
    padding: 18px;
    background-color: var(--card, transparent);
    color: var(--card-foreground, inherit);
  }
  .ttflow label {
    font-size: 13px;
    padding: 8px;
    gap: 5px;
  }
  .ttflow label small {
    font-size: 11px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ttflow * {
    transition: none !important;
    animation: none !important;
  }
}
.ttflow header {
  height: auto;
}
.ttflow.trail section,
.ttflow.beans .finish {
  margin: 0;
  text-align: left;
}
.ttflow.beans .finish {
  text-align: center;
}
.ttflow .bagrow {
  text-align: left;
}
.ttflow legend {
  padding: 0;
}
.ttflow .terms {
  border-top: 1px solid var(--border, #e8eaf0);
  margin-top: 18px;
}
.ttflow .terms summary {
  justify-content: space-between;
  padding-bottom: 0;
}
.ttflow .terms summary:after {
  content: "+";
  font-size: 18px;
}
.ttflow .terms[open] summary:after {
  content: "−";
}
.ttflow .terms p {
  font-size: 13px;
}
.ttflow .cardcopy small:before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #20af77;
}
.ttflow.ice .cardcopy small:before {
  background: #6084d2;
}
.ttflow .plastic:after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    115deg,
    transparent 30%,
    #fff3 50%,
    transparent 70%
  );
  transform: translateX(-100%);
  transition: transform 0.85s;
}
.ttflow .plastic:hover:after {
  transform: translateX(100%);
}
.ttflow .cardactions,
.ttflow .orderside {
  min-width: 0;
}
.ttflow .split {
  display: block;
}
@container ttpanel (min-width:530px) {
  .ttflow .split {
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    gap: 5%;
    padding: 10px 1.5%;
  }
  .ttflow .cardcopy {
    margin: 0 0 23px;
  }
  .ttflow .plastic {
    margin: 0;
  }
  .ttflow .bagrow {
    display: grid;
    grid-template-columns: 1fr auto;
    margin: 0;
  }
  .ttflow .bagart {
    grid-column: 1/-1;
    width: 100%;
    height: 220px;
    background: radial-gradient(ellipse at 18% 0%, #fff9ec, #dcc6ad);
    overflow: hidden;
  }
  .ttflow .bagart div {
    transform: rotate(-9deg) scale(2.6);
    box-shadow: 6px 8px 8px #54271145;
  }
  .ttflow .bagart div:before {
    content: "";
    position: absolute;
    width: 100%;
    height: 100%;
    background: #6b3027;
    z-index: -1;
    top: 3px;
    left: 8px;
    transform: rotate(21deg);
    border-radius: 3px;
    box-shadow: 4px 5px 8px #30231833;
  }
  .ttflow.trail .split {
    padding: 0;
    gap: 0;
    grid-template-columns: 48% 52%;
  }
  .ttflow.trail .view {
    height: 100%;
    min-height: 426px;
  }
  .ttflow.trail section {
    padding: clamp(22px, 5cqw, 52px);
  }
  .ttflow.trail h2 {
    font-size: clamp(32px, 5cqw, 44px);
  }
  .ttflow.step1 .view b {
    color: var(--foreground, #143933);
    text-shadow: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ttflow .plastic:after {
    transition: none;
  }
}
.ttflow .terms input[type="checkbox"] {
  appearance: auto;
  width: 16px;
  height: 16px;
  accent-color: var(--accent);
}
.ttflow .terms label {
  font-size: 13px;
  min-height: 40px;
}
.ttflow .terms label:has(input:disabled) {
  opacity: 0.6;
  cursor: default;
}
.ttflow.tide {
  --ink: var(--card-foreground, var(--foreground, #131416));
  --soft: var(--muted-foreground, #656565);
  --accent: var(--primary, #18191b);
  background: var(--card, var(--background, white));
  font-family: var(--font-sans, inherit);
  border: 1px solid var(--border, var(--border, #e6e7ea));
  border-radius: var(--radius, 21px);
  padding: clamp(16px, 3vw, 32px);
  box-shadow:
    0 16px 38px -22px #0f112022,
    0 2px 5px #12141c06;
}
.ttflow .plastic {
  isolation: isolate;
  position: relative;
  aspect-ratio: 340/210;
  overflow: hidden;
  background: linear-gradient(
    120deg,
    #101d30,
    #253954 35%,
    #657892 75%,
    #aab6bf
  );
  color: white;
  border-radius: 5% / 8%;
  box-shadow:
    inset 0 1px 2px #ffffff5c,
    0 14px 18px -11px #0c183d66;
  container-type: inline-size;
}
.ttflow .plastic > * {
  position: absolute;
}
.ttflow .plastic .etch {
  inset: 0;
  width: 100%;
  color: #e6faff9c;
  transition: transform 0.85s cubic-bezier(0.2, 0.8, 0.22, 1);
}
.ttflow .plastic b {
  font-weight: 550;
  font-size: 7.7cqw;
  top: 8%;
  left: 7%;
  letter-spacing: -0.075em;
}
.ttflow .plastic .signal {
  right: 7%;
  top: 13%;
  transform: rotate(90deg);
  width: 6cqw;
  height: 6cqw;
}
.ttflow .plastic .chip {
  top: 43%;
  left: 7%;
  width: 12%;
  color: #ede3c4;
}
.ttflow .plastic strong {
  bottom: 11%;
  left: 7%;
  font:
    500 4.6cqw ui-monospace,
    monospace;
  letter-spacing: 0.09em;
}
.ttflow .plastic .seal {
  bottom: 11%;
  right: 7%;
  width: 9%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #ffffffbc;
  box-shadow: -6cqw 0 #ffffff91;
}
.ttflow .plastic .frost {
 border-radius:inherit;
  inset: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 6px;
  background: #d5edffb8;
  color: #142536;
  font-weight: 620;
  font-size: 5.6cqw;
  backdrop-filter: blur(3px);
  animation: ttappear 0.32s ease-out;
}
.ttflow.ice .plastic .etch {
  transform: scale(1.6) rotate(-27deg);
}
.ttflow .accountline {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  margin-top: 18px;
}
.ttflow .accountline span {
  color: var(--muted-foreground, #767980);
  font-variant-numeric: tabular-nums;
}
.ttflow.tide .cardcopy {
  margin: 24px 0 17px;
}
.ttflow.tide h2 {
  font-weight: 590;
  font-size: 23px;
  display: flex;
  gap: 10px;
  align-items: center;
}
.ttflow.tide h2:before {
  content: "";
  width: 8px;
  height: 8px;
  background: #09ad77;
  border-radius: 50%;
  box-shadow: 0 0 0 4px #e3faf1;
  margin-left: 4px;
}
.ttflow.ice h2:before {
  background: #4485ed;
  box-shadow: 0 0 0 4px #e5efff;
}
.ttflow.tide p {
  font-size: 13px;
  margin-top: 7px;
}
.ttflow.tide button {
  height: 42px;
  border-radius: var(--radius, 10px);
  font-size: 14px;
}
.ttflow.tide .channels {
  border: none;
  padding: 0;
  margin-top: 22px;
  min-width: 0;
}
.ttflow.tide legend {
  font-size: 12px;
  color: var(--muted-foreground, #74767c);
  padding: 0 0 6px;
  font-weight: 500;
}
.ttflow.tide label {
  font-size: 13px;
  cursor: pointer;
  min-height: 42px;
  gap: 10px;
}
.ttflow.tide label + label {
  border-top: 1px solid var(--border, #ededee);
}
.ttflow.tide label svg {
  color: var(--muted-foreground, #686a72);
}
.ttflow.tide input[type="checkbox"] {
  appearance: none;
  margin-left: auto;
  width: 34px;
  height: 20px;
  flex-shrink: 0;
  background: var(--muted, #dcdde1);
  border-radius: var(--radius, 14px);
  cursor: pointer;
  padding: 3px;
  transition: background 0.2s;
}
.ttflow.tide input[type="checkbox"]:before {
  content: "";
  display: block;
  height: 14px;
  width: 14px;
  background: var(--card, white);
  border-radius: 50%;
  transition: transform 0.22s;
  box-shadow: 0 1px 3px #0002;
}
.ttflow.tide input:checked {
  background: #191a1e;
}
.ttflow.tide input:checked:before {
  transform: translateX(14px);
}
.ttflow.tide input:disabled {
  opacity: 0.55;
  cursor: default;
}
@container ttpanel (min-width:530px) {
  .ttflow.tide .cardcopy {
    margin-top: 0;
  }
  .ttflow.tide .split {
    gap: 7%;
    padding: 3px 1%;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ttflow.tide *,
  .ttflow.tide *:before,
  .ttflow.tide *:after {
    transition: none !important;
    animation: none !important;
  }
}
.ttflow.tide .channels label {
  border: none;
  background: none;
  border-radius: 0;
  padding: 0;
  margin: 0;
}
.ttflow.tide .channels label + label {
  border-top: 1px solid var(--border, #efeff2);
}

.ttflow.tide button {border-radius:var(--radius,10px)}
.ttflow.tide .primary {color:var(--primary-foreground,white)}
.ttflow.tide .accountline span,.ttflow.tide legend,.ttflow.tide label svg {color:var(--soft)}
.ttflow.tide .channels label + label {border-color:var(--border,var(--border, #efeff2))}
.ttflow.tide input[type="checkbox"] {background:var(--input,#dcdde1)}
.ttflow.tide input[type="checkbox"]:checked {background:var(--accent)}
.ttflow.tide input:checked:before {background:var(--primary-foreground,white)}
.ttflow.tide :focus-visible {outline-color:var(--ring,#3884fc)}

.ttflow :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttflow,.ttflow *,.ttflow *::before,.ttflow *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
