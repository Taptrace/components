"use client";
import { useState } from "react";

function Stage({
  brand,
  heading,
  color,
  children,
}: {
  brand: string;
  heading: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="ttmotion"
      style={{ "--ink": color } as React.CSSProperties}
    >
      <style>{`
.ttmotion{box-sizing:border-box;isolation:isolate;position:relative;text-align:left;width:min(100%,440px);margin:auto;padding:clamp(14px,5%,26px);background:var(--card, white);color:var(--card-foreground, #15161b);border-radius:var(--radius, 25px);box-shadow:0 20px 45px #14223a17,0 1px 4px #1224390c;font:500 14px/1.4 var(--font-sans, system-ui);overflow:hidden}
.ttmotion *{box-sizing:border-box}
.ttmotion header{display:flex;align-items:center;gap:8px;position:static;background:none;padding:0;border:none;font:600 11px monospace;letter-spacing:2px;text-transform:uppercase;color:var(--foreground, var(--ink))}
.ttmotion header:before{content:"";width:13px;height:13px;border:4px double;border-radius:50%}
.ttmotion h3{font:650 clamp(22px,4vw,29px)/1.1 var(--font-sans, system-ui);letter-spacing:-.045em;margin:12px 0 18px;color:inherit}
.ttmotion .scene{position:relative;isolation:isolate;overflow:hidden;border-radius:18px;display:grid;place-items:center;height:210px;background:linear-gradient(145deg,color-mix(in srgb,var(--ink) 6%,white),color-mix(in srgb,var(--ink) 22%,white));color:var(--ink)}
.ttmotion .scene *{transition:transform .65s cubic-bezier(.2,.8,.18,1),opacity .4s,background .4s}
.ttmotion .row{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.ttmotion button{appearance:none;cursor:pointer;flex:1 1 auto;border:0;min-height:44px;background:var(--muted, #f2f3f6);color:var(--foreground, #20232b);padding:10px 12px;border-radius:var(--radius, 13px);font:600 14px var(--font-sans, system-ui);transition:transform .2s,background .25s}
.ttmotion button[aria-pressed=true],.ttmotion button.primary{color:var(--primary-foreground, white);background:var(--primary, var(--ink))}
.ttmotion button:active{transform:scale(.96)}
.ttmotion button:focus-visible{outline:3px solid #3764fe;outline-offset:2px}
.ttmotion output{display:block;margin:16px 0 10px;min-height:40px;line-height:1.45;color:var(--foreground, #444957)}
.ttmotion .pop{animation:ttmPop .46s cubic-bezier(.22,1.55,.32,1) both}
@keyframes ttmPop{from{opacity:0;transform:translateY(8px) scale(.88)}}
@media(prefers-reduced-motion:reduce){.ttmotion *,.ttmotion .scene *,.ttmotion .pop{animation:none!important;transition:none!important}}

.ttmotion :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttmotion,.ttmotion *,.ttmotion *::before,.ttmotion *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <header>{brand}</header>
      <h3>{heading}</h3>
      {children}
    </section>
  );
}

export default function ParcelTrail() {
  const [step, set] = useState(0),
    [locker, toggle] = useState(false);
  return (
    <Stage
      brand="March / 284"
      heading={
        [
          "Leaving the shop",
          "On the way",
          locker ? "Ready for pickup" : "Delivered",
        ][step]
      }
      color="#006449"
    >
      <div className="scene">
        <svg viewBox="0 0 320 200" width="100%" height="100%" aria-hidden>
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              stroke="white"
              strokeWidth="6"
              d={`M${i * 38 - 120} 0l90 200M0 ${i * 35}l320 -130`}
            />
          ))}
          {[0, 1].map((i) => (
            <path
              key={i}
              d="M30 160H115Q135 160 135 140V75Q135 52 158 52H284"
              stroke={i ? "currentColor" : "#fff"}
              strokeWidth={i ? 6 : 10}
              fill="none"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray="1"
              strokeDashoffset={i ? 1 - step / 2 : 0}
              style={{ transition: "stroke-dashoffset .8s ease" }}
            />
          ))}
          <circle
            cx="284"
            cy="52"
            r="11"
            stroke="white"
            strokeWidth="4"
            fill="currentColor"
          />
          <text x="282" y="30" textAnchor="end" fontSize="14">
            {locker ? "Locker 4" : "Home"}
          </text>
        </svg>
      </div>
      <output>
        {step === 0
          ? "Choose a destination before dispatch."
          : step === 1
            ? "Arriving by 16:00. Destination locked."
            : locker
              ? "Pickup code 4268 · Locker 4"
              : "Left at the front door at 15:48."}
      </output>
      <div className="row">
        {!step && (
          <button aria-pressed={locker} onClick={() => toggle(!locker)}>
            {locker ? "Use home" : "Use locker"}
          </button>
        )}
        <button className="primary" onClick={() => set((step + 1) % 3)}>
          {["Dispatch", "Show arrival", "New parcel"][step]}
        </button>
      </div>
    </Stage>
  );
}

