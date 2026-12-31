"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

export const holdStyles = `
.ttHold{--p:0;box-sizing:border-box;width:100%;padding:20px;border-radius:24px;background:var(--card,var(--tile,#fff));color:var(--card-foreground,var(--ink,#15171c));box-shadow:0 0 0 1px color-mix(in srgb,currentColor 10%,transparent),0 20px 44px -30px #14205a66;font:400 15px/1.5 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.012em;text-align:left}
.ttHold strong{display:block;font-size:17px;line-height:1.35;font-weight:600;letter-spacing:-.022em}
.ttHold p{margin:5px 0 0;color:color-mix(in srgb,currentColor 68%,transparent)}
.ttHoldRow{display:flex;gap:8px;margin-top:18px}
.ttHold button{all:unset;white-space:nowrap;box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center;min-height:50px;padding:0 18px;border-radius:15px;cursor:pointer;font-weight:560;text-align:center;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;transition:transform .2s,background .3s}
.ttHold button[hidden]{display:none}
.ttHold button:focus-visible{outline:2px solid var(--primary,#3048ed);outline-offset:3px}
.ttHold .ttHoldNo{background:color-mix(in srgb,currentColor 6%,transparent)}
.ttHold .ttHoldYes{flex:1;overflow:hidden;isolation:isolate;background:color-mix(in srgb,var(--primary,#3048ed) 13%,transparent);transform:scale(calc(1 - var(--p)*.022))}
.ttHoldYes i{position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:linear-gradient(90deg,var(--primary,#3048ed) 60%,#7ea0ff);clip-path:inset(0 calc(100% - var(--p)*100%) 0 0 round 15px)}
.ttHoldYes b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:inherit;color:var(--primary-foreground,#fff);clip-path:inset(0 calc(100% - var(--p)*100%) 0 0)}
.ttHoldYes svg{width:17px;height:17px;stroke-dasharray:18;animation:ttMark .4s ease-out backwards}
.ttHold output{display:block;min-height:20px;margin-top:10px;font-size:13.5px;color:color-mix(in srgb,currentColor 66%,transparent)}
@keyframes ttMark{from{stroke-dashoffset:18}}
@media (prefers-reduced-motion:reduce){.ttHold .ttHoldYes{transform:none}.ttHoldYes svg{animation:none}}
`;

export default function HoldToApprove({ title, children, onApprove, onDecline, seconds = 1.1, action = "Hold to approve" }: {
  title: string;
  /** Say exactly what will happen. */
  children?: ReactNode;
  onApprove: () => void;
  onDecline: () => void;
  seconds?: number;
  action?: string;
}) {
  const card = useRef<HTMLDivElement>(null);
  const hold = useRef({ on: false, amount: 0, frame: 0, last: 0, used: 0 });
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null);
  const [note, setNote] = useState("");
  const [armed, arm] = useState(false);
  useEffect(() => () => cancelAnimationFrame(hold.current.frame), []);

  function finish(next: "yes" | "no") {
    cancelAnimationFrame(hold.current.frame);
    hold.current.on = false;
    card.current?.style.setProperty("--p", next === "yes" ? "1" : "0");
    setAnswer(next);
    setNote(next === "yes" ? "Approved. The agent can continue." : "Declined. Nothing was changed.");
    (next === "yes" ? onApprove : onDecline)();
  }
  function tick(now: number) {
    const h = hold.current, dt = (now - (h.last || now)) / 1000;
    h.last = now;
    h.amount = Math.max(0, Math.min(1, h.amount + (h.on ? dt / seconds : -dt * 3.5)));
    card.current?.style.setProperty("--p", String(h.amount));
    if (h.amount >= 1) return finish("yes");
    if (h.on || h.amount > 0) h.frame = requestAnimationFrame(tick);
  }
  function start() {
    const h = hold.current;
    if (answer || h.on) return;
    h.on = true;
    h.last = 0;
    h.used = Date.now();
    setNote("");
    cancelAnimationFrame(h.frame);
    h.frame = requestAnimationFrame(tick);
  }
  function release() {
    const h = hold.current;
    if (!h.on) return;
    h.on = false;
    h.used = Date.now();
    if (h.amount < 1) setNote("Keep holding until the button is full.");
  }
  return (
    <div className="ttHold" ref={card} role="group" aria-label={title}>
      <style>{holdStyles}</style>
      <strong>{title}</strong>
      {children && <p>{children}</p>}
      <div className="ttHoldRow">
        <button type="button" className="ttHoldNo" disabled={!!answer} hidden={!!answer} onClick={() => finish("no")}>Decline</button>
        <button type="button" className="ttHoldYes" aria-disabled={!!answer}
          onPointerDown={(event) => { if (event.button === 0) { event.currentTarget.setPointerCapture(event.pointerId); start(); } }}
          onPointerUp={release} onPointerCancel={release} onBlur={release}
          onContextMenu={(event) => event.preventDefault()}
          onKeyDown={(event) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); if (!event.repeat) start(); } }}
          onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); release(); } }}
          onClick={() => {
            // Screen readers and voice control can't hold, so they confirm with a second press.
            if (answer || Date.now() - hold.current.used < 600) return;
            if (armed) finish("yes");
            else { arm(true); setNote("Press again to approve."); }
          }}>
          <i aria-hidden="true" />
          <span>{answer === "no" ? "Declined" : answer ? "Approved" : action}</span>
          <b aria-hidden="true">
            {answer === "yes" && <svg viewBox="0 0 17 17" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 3.7 3.6L14 5" /></svg>}
            {answer === "yes" ? "Approved" : action}
          </b>
        </button>
      </div>
      <output aria-live="polite">{note}</output>
    </div>
  );
}
