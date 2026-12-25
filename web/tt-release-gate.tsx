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

export default function ReleaseGate({
  onRelease,
  brand = "Kiln / Release",
}: { onRelease?: (live: boolean) => void; brand?: string } = {}) {
  const [step, set] = useState(0);
  return (
    <Stage
      brand={brand}
      heading={
        ["Preflight", "Build paused", "Ready to ship", "Version 18 live"][step]
      }
      color="#4a3675"
    >
      <div className="scene" style={{ alignContent: "center", gap: 7 }}>
        {["Type checks", "Required secrets", "Publish"].map((name, i) => {
          const blocked = i === 1 && step === 1,
            done = step > i;
          return (
            <div
              key={name}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                width: "86%",
                borderRadius: 11,
                padding: "12px",
                background: blocked ? "#ffe7db" : "white",
                color: blocked ? "#8a3113" : "inherit",
                transform: blocked ? "translateX(6px)" : "none",
              }}
            >
              {name}
              <b
                className="pop"
                key={step}
                style={{ animationDelay: i * 95 + "ms" }}
              >
                {blocked ? "Missing" : done ? "✓" : "···"}
              </b>
            </div>
          );
        })}
      </div>
      <output>
        {
          [
            "Check the staging build before release.",
            "MAIL_FROM is missing. Previous version still live.",
            "All checks passed. Publish when ready.",
            "Deployment complete.",
          ][step]
        }
      </output>
      <div className="row">
        <button
          className="primary"
          onClick={() => {
            set((step + 1) % 4);
            onRelease?.(step === 2);
          }}
        >
          {
            ["Run checks", "Restore setting", "Publish build", "Start over"][
              step
            ]
          }
        </button>
      </div>
    </Stage>
  );
}

