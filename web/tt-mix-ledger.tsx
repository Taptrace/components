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

export default function MixLedger({
  thisWeek = [32, 12, 60, 19, 41, 22, 6],
  lastWeek = [12, 20, 15, 52, 28, 45, 24],
  weekday = 0,
  onPick,
  previous = false,
  brand = "Ledger / Sales",
}: {
  thisWeek?: number[];
  lastWeek?: number[];
  weekday?: number;
  previous?: boolean;
  onPick?: (day: number, previous: boolean) => void;
  brand?: string;
} = {}) {
  const [week, set] = useState(previous),
    [detail, show] = useState(weekday);
  const values = week ? lastWeek : thisWeek;
  if (
    [thisWeek, lastWeek].some(
      (s) => s.length !== 7 || s.some((v) => !Number.isFinite(v) || v < 0),
    ) ||
    !Number.isInteger(detail) ||
    detail < 0 ||
    detail > 6
  )
    return <p role="alert">Provide seven daily sales amounts per week.</p>;
  const benchmark = week ? thisWeek : lastWeek;
  const peak = Math.max(...thisWeek, ...lastWeek)||1;
  function pick(day: number, prior: boolean) {
    set(prior);
    show(day);
    onPick?.(day, prior);
  }
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return (
    <Stage
      brand={brand}
      heading={
        "€" +
        (values.reduce((a,b)=>a+Math.round(b*100),0)/100).toLocaleString("en-IE") +
        (week ? " last week" : " this week")
      }
      color="#124d43"
    >
      <div
        className="scene"
        style={{
          display: "flex",
          alignItems: "end",
          gap: 6,
          background:
            "repeating-linear-gradient(to top, #e3ebe7 0 1px, transparent 1px 43px) center bottom 33px / 100% 130px no-repeat,#f6f9f7",
          padding: "16px 12px",
        }}
      >
        {values.map((v, i) => (
          <button
            key={i}
            aria-label={days[i]}
            aria-description={"€" + v + " versus €" + benchmark[i]}
            title={days[i] + " • €" + v + " versus €" + benchmark[i]}
            aria-pressed={detail === i}
            style={{
              display: "grid",
              alignContent: "end",
              height: "100%",
              width: "12%",
              minWidth: 0,
              background: "none",
              color: "#284841",
              padding: 0,
              fontSize: 10,
            }}
            onClick={() => pick(i, week)}
          >
            <span
              style={{
                position: "relative",
                display: "block",
                height: 135,
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  display: "block",
                  background: detail === i ? "#104b3f" : "#abcec3",
                  height: 135,
                  transform: "scaleY(" + v / peak + ")",
                  transformOrigin: "bottom",
                  transitionDelay: i * 30 + "ms",
                  borderRadius: "5px 5px 0 0",
                }}
              />
              <span
                aria-hidden
                style={{
                  position: "absolute",
                  inset: "auto 0 0",
                  borderTop: "2px dashed #92502c",
                  transform:
                    "translateY(-" +
                    Math.round((135 * benchmark[i]) / peak) +
                    "px)",
                }}
              />
            </span>
            {days[i]}
          </button>
        ))}
      </div>
      <div
        style={{
          fontSize: 12,
          marginTop: 10,
          color: "var(--muted-foreground,#5d6863)",
          display: "flex",
          gap: 7,
          alignItems: "center",
        }}
      >
        <span style={{ width: 19, borderTop: "2px dashed #92502c" }} />
        {week ? "This week" : "Last week"}
      </div>
      <output>
        {days[detail]} · €{values[detail]} in sales · €{benchmark[detail]}{" "}
        {week ? "this week" : "last week"}
      </output>
      <div className="row">
        <button aria-pressed={!week} onClick={() => pick(detail, false)}>
          This week
        </button>
        <button aria-pressed={week} onClick={() => pick(detail, true)}>
          Last week
        </button>
      </div>
    </Stage>
  );
}

