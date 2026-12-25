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

export default function PrivacyLens({
  message = "Can you resend my invoice?",
  onPrepare,
  brand = "Veil / Support",
}: { message?: string; onPrepare?: () => void; brand?: string } = {}) {
  const [hidden, set] = useState(false),
    [shared, share] = useState(false);
  return (
    <Stage
      brand={brand}
      heading={onPrepare ? "Prepare support note" : "Share a transcript"}
      color="#1a465c"
    >
      <div className="scene">
        <div
          style={{
            width: "88%",
            background: "white",
            padding: 16,
            borderRadius: 15,
            boxShadow: "0 10px 30px #122a4820",
          }}
        >
          {message}
          <br />
          {["mia@example.org", "+1 202 555 0142"].map((t, i) => (
            <div
              key={t}
              style={{
                marginTop: 12,
                position: "relative",
                font: "13px monospace",
                overflowWrap: "anywhere",
              }}
            >
              {hidden ? "[redacted]" : t}
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "repeating-linear-gradient(120deg,#233945 0 3px,#344e62 3px 6px)",
                  borderRadius: 5,
                  transformOrigin: "left",
                  transform: "scaleX(" + (hidden ? 1 : 0) + ")",
                  transitionDelay: i * 0.11 + "s",
                }}
              />
            </div>
          ))}
        </div>
      </div>
      <output>
        {shared
          ? onPrepare
            ? "Redacted file ready. No contact fields included."
            : "Shared copy contains no contact details."
          : hidden
            ? "Two fields removed from the preview."
            : "Email and phone visible. Hide both to continue."}
      </output>
      <div className="row">
        <button
          onClick={() => {
            set(!hidden);
            share(false);
          }}
        >
          {hidden ? "Reset" : "Hide details"}
        </button>
        {hidden && !shared && (
          <button
            className="primary"
            onClick={() => {
              onPrepare?.();
              share(true);
            }}
          >
            {onPrepare ? "Download note" : "Share copy"}
          </button>
        )}
      </div>
    </Stage>
  );
}

