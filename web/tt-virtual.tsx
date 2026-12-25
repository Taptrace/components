"use client";
import { useState, useEffect } from "react";
import {
  Eye,
  EyeOff,
  Repeat,
  ShoppingBag,
  Check,
  ShieldCheck,
} from "lucide-react";
export type CardMode = "Single use" | "Recurring";
export type CardFinish = "Lagoon" | "Ink" | "Rose";
export type VirtualDesign = { mode: CardMode; finish: CardFinish };
const colors: Record<CardFinish, string> = {
  Lagoon: "linear-gradient(132deg,#062f38 11%,#146761 51%,#70c4ab)",
  Ink: "linear-gradient(132deg,#151729 9%,#334478 59%,#929fef)",
  Rose: "linear-gradient(132deg,#491933 10%,#97365e 63%,#f8b497)",
};
const modes: CardMode[] = ["Single use", "Recurring"];
export default function Virtual({
  brand = "Forma",
  initialFinish = "Lagoon",
  initialMode = "Single use",
  onChange,
}: {
  brand?: string;
  initialFinish?: CardFinish;
  initialMode?: CardMode;
  onChange?: (design: VirtualDesign | null) => void;
} = {}) {
  const [finish, paint] = useState(initialFinish),
    [mode, pick] = useState(initialMode),
    [issued, set] = useState(false),
    [shown, show] = useState(false);
  useEffect(() => {
    if (!shown) return;
    const hide = () => show(false);
    const timeout = window.setTimeout(hide, 10000);
    document.addEventListener("visibilitychange", hide);
    window.addEventListener("blur", hide);
    return () => {
      window.clearTimeout(timeout);
      document.removeEventListener("visibilitychange", hide);
      window.removeEventListener("blur", hide);
    };
  }, [shown]);
  return (
    <div className="ttvc" role="region" aria-label="Virtual card designer">
      <style>{`
.ttvc {
  width: min(100%, 800px);
  font: 14px/1.45 var(--font-sans, system-ui);
  letter-spacing: -0.02em;
  color: var(--card-foreground, #191c22);
  background: var(--card, white);
  border-radius: var(--radius, 22px);
  border: 1px solid var(--border, #e0e3e8);
  text-align: left;
  container-type: inline-size;
  overflow: hidden;
  box-shadow: 0 8px 22px #15273c09;
}
.ttvc * {
  box-sizing: border-box;
  min-width: 0;
  overflow-wrap: anywhere;
}
.ttvc .vcgrid {
  display: grid;
  grid-template-columns: 51% 1fr;
}
.ttvc .vcscene {
  background: radial-gradient(ellipse at 50% 10%, #fff, #eef1f5 80%);
  padding: 29px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
}
.ttvc .vcface {
  isolation: isolate;
  position: relative;
  overflow: hidden;
  container-type: inline-size;
  width: 100%;
  max-width: 350px;
  aspect-ratio: 1.59;
  border-radius: var(--radius, 17px);
  color: white;
  box-shadow:
    0 18px 21px -14px #0a112f55,
    inset 0 1px 1px #ffffff70;
}
.ttvc .vcsurface {
  position: absolute;
  inset: 0;
  padding: 7%;
  display: flex;
  flex-direction: column;
  align-items: start;
  font-size: 4cqw;
}
.ttvc .vcprint {
  position: absolute;
  width: 100%;
  height: 100%;
  inset: 0;
  z-index: -1;
}
.ttvc .vcsurface strong {
  font-weight: 560;
  font-size: 7cqw;
  line-height: 1.1;
  letter-spacing: -0.065em;
  max-width: 66%;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ttvc .vcsurface small {
  position: absolute;
  top: 10%;
  color: white;
  background: #0b182fbd;
  padding: 0.3em 0.65em;
  border-radius: var(--radius, 7px);
  right: 7%;
  font-size: 3.4cqw;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.ttvc .vcsurface span {
  margin-top: auto;
  font:
    500 5.1cqw ui-monospace,
    monospace;
  letter-spacing: 0.04em;
}
.ttvc .vcsurface b {
  font-size: 3.6cqw;
  margin-top: 4%;
  font-weight: 500;
}
.ttvc .vcfinish {
  display: flex;
  gap: 5px;
}
.ttvc button {
  cursor: pointer;
  font: inherit;
  background: none;
  border: none;
  color: inherit;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 9px;
}
.ttvc button:focus-visible {
  outline: 3px solid #3970ed;
  outline-offset: 2px;
}
.ttvc .vcfinish button {
  width: 44px;
  height: 44px;
  border-radius: 50%;
}
.ttvc .vcfinish i {
  width: 27px;
  height: 27px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: white;
}
.ttvc .vcfinish button[aria-pressed="true"] i {
  box-shadow:
    0 0 0 3px #f4f7fb,
    0 0 0 4px #646c75;
}
.ttvc .vcbody {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ttvc h3 {
  font: 620 23px/1.16 var(--font-sans, system-ui);
  letter-spacing: -0.045em;
  margin: 0 0 8px;
}
.ttvc .vcmode {
  width: 100%;
  padding: 14px 12px;
  text-align: left;
  border-radius: var(--radius, 13px);
  border: 1px solid var(--border, #e1e5e9);
  justify-content: start;
}
.ttvc .vcmode svg {
  flex: none;
}
.ttvc .vcmode b {
  font-weight: 600;
  display: block;
}
.ttvc .vcmode small,
.ttvc .vcbody > small {
  font-size: 12px;
  color: var(--muted-foreground, #626875);
  font-weight: 400;
  display: block;
}
.ttvc .vcmode i {
  margin-left: auto;
  width: 17px;
  height: 17px;
  border-radius: 50%;
  border: 1px solid var(--border, #aeb4bc);
  flex: none;
}
.ttvc .vcmode[aria-pressed="true"] {
  border-color: #2b3035;
  background: var(--muted, #f8f9fa);
}
.ttvc .vcmode[aria-pressed="true"] i {
  border: 5px solid #202429;
  background: var(--card, white);
}
.ttvc .vcbody .vcgo {
  background: #191c21;
  color: white;
  font-weight: 550;
  border-radius: var(--radius, 12px);
  min-height: 46px;
  width: 100%;
  padding: 9px;
  margin-top: auto;
}
.ttvc .vcbody .vcdiscard {
  min-height: 42px;
  color: var(--foreground, #9b3030);
}
.ttvc .vcbody p {
  margin: 0 0 8px;
  line-height: 1.6;
}
.ttvc .vcstatus {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 550;
  color: var(--muted-foreground, #196353);
}
@media (prefers-reduced-motion: no-preference) {
  .ttvc .vcprint {
    animation: vcshift 0.52s cubic-bezier(0.1, 0.7, 0.2, 1);
  }
  .ttvc .vcmode {
    transition:
      background 0.22s,
      border-color 0.22s;
  }
  @keyframes vcshift {
    from {
      transform: translateX(12%) scale(1.15);
      opacity: 0.3;
    }
  }
}
@container (max-width:645px) {
  .ttvc .vcgrid {
    display: block;
  }
  .ttvc .vcscene {
    padding: 20px 19px 13px;
    gap: 12px;
  }
  .ttvc .vcbody {
    padding: 20px 17px;
  }
  .ttvc h3 {
    font-size: 21px;
  }
  .ttvc .vcmode {
    padding: 11px;
  }
  .ttvc .vcface {
    border-radius: var(--radius, 13px);
  }
}

.ttvc :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttvc,.ttvc *,.ttvc *::before,.ttvc *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="vcgrid">
        <div className="vcscene">
          <div className="vcface" style={{ background: colors[finish] }}>
            <div className="vcsurface">
              <svg
                className="vcprint"
                key={finish + mode + issued}
                viewBox="0 0 350 220"
                fill="none"
                aria-hidden="true"
              >
                {Array.from({ length: 52 }, (_, i) => (
                  <path
                    key={i}
                    d={
                      mode === "Single use"
                        ? `M ${72 + i * 3.1} 245 C 360 ${85 + i * 3.3} ${80 + i * 1.9} ${102 - i * 1.5} ${365 + i * 1.4} ${6 - i * 1.8}`
                        : `M ${54 + i * 3} 246 Q ${384 - i * 4} ${188 - i * 4} ${356 + i * 2} ${12 + i * 3}`
                    }
                    stroke="white"
                    strokeOpacity={0.25 + (0.45 * i) / 52}
                    strokeWidth=".85"
                  />
                ))}
              </svg>
              <strong>{brand}</strong>
              <small>Virtual</small>
              <span aria-live="polite">
                {shown ? "DEMO · 7215" : "••••  ••••  ••••"}
              </span>
              <b>{mode}</b>
            </div>
          </div>
          {issued ? (
            <div className="vcstatus">
              <ShieldCheck size={17} />
              Demo card ready
            </div>
          ) : (
            <div role="group" aria-label="Card colour" className="vcfinish">
              {(Object.keys(colors) as CardFinish[]).map((t) => (
                <button
                  type="button"
                  key={t}
                  aria-label={t}
                  title={t}
                  aria-pressed={finish === t}
                  onClick={() => paint(t)}
                >
                  <i style={{ background: colors[t] }}>
                    {finish === t && <Check size={15} />}
                  </i>
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="vcbody">
          <h3>{issued ? "Your demo card" : "Create a virtual card"}</h3>
          {issued ? (
            <>
              <p>
                {mode === "Recurring"
                  ? "Use this card for repeat payments, like a monthly subscription."
                  : "This card expires after one purchase."}
              </p>
              <small role="status">
                {shown
                  ? "The sample number hides after 10 seconds."
                  : "Sample number hidden."}
              </small>
              <button
                type="button"
                className="vcgo"
                onClick={() => show(!shown)}
              >
                {shown ? (
                  <>
                    <EyeOff size={17} />
                    Hide number
                  </>
                ) : (
                  <>
                    <Eye size={17} />
                    Reveal demo number
                  </>
                )}
              </button>
              <button
                type="button"
                className="vcdiscard"
                onClick={() => {
                  set(false);
                  show(false);
                  onChange?.(null);
                }}
              >
                Discard demo card
              </button>
            </>
          ) : (
            <>
              {modes.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="vcmode"
                  aria-label={t}
                  aria-pressed={t === mode}
                  onClick={() => pick(t)}
                >
                  {t === "Single use" ? (
                    <ShoppingBag size={19} />
                  ) : (
                    <Repeat size={19} />
                  )}
                  <span>
                    <b>{t}</b>
                    <small>
                      {t === "Single use"
                        ? "Expires after one purchase"
                        : "For subscriptions and bills"}
                    </small>
                  </span>
                  <i />
                </button>
              ))}
              <button
                type="button"
                className="vcgo"
                onClick={() => {
                  set(true);
                  onChange?.({ mode, finish });
                }}
              >
                Create virtual card
              </button>
              <small>Preview only. No real card is issued.</small>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
