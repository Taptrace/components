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

export default function VinylCue() {
  const [track, set] = useState(0),
    [playing, play] = useState(false);
  return (
    <Stage
      brand="Side B / Queue"
      heading={["Dune radio", "Saltwater", "New moon"][track]}
      color="#22232b"
    >
      <style>{`@keyframes ttmVinyl{to{rotate:360deg}}`}</style>
      <div className="scene" aria-hidden>
        <div
          style={{
            width: 174,
            height: 174,
            borderRadius: "50%",
            background:
              "repeating-radial-gradient(#16161a 0 3px,#29292d 4px 5px)",
            boxShadow: "0 10px 20px #10121f55",
            display: "grid",
            placeItems: "center",
            animation: "ttmVinyl 7s linear infinite",
            animationPlayState: playing ? "running" : "paused",
          }}
        >
          <b
            style={{
              padding: 18,
              borderRadius: 60,
              background: ["#ffac82", "#8ee1dd", "#d4c7ef"][track],
              fontSize: 21,
            }}
          >
            0{track + 1}
          </b>
        </div>
        <div
          style={{
            position: "absolute",
            top: 18,
            right: "12%",
            width: 8,
            height: 125,
            borderRadius: 10,
            background: "linear-gradient(90deg,#444,#fff,#333)",
            transformOrigin: "top",
            transform: "rotate(" + (playing ? 28 : -5) + "deg)",
            boxShadow: "1px 3px 4px #12121250",
          }}
        />
      </div>
      <output>
        {playing ? "Playing" : "Paused"} · Track {track + 1} of 3 · Silent
        preview
      </output>
      <div className="row">
        <button className="primary" onClick={() => play(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
        <button onClick={() => set((track + 1) % 3)}>Next track</button>
      </div>
    </Stage>
  );
}

