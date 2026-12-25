"use client";
import { useState } from "react";
function Panel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="tti">
      <style>{`
.tti{container-type:inline-size;width:100%;min-width:0;text-align:left;color:var(--card-foreground, #192427);border:1px solid #15262814;border-radius:var(--radius, 20px);background:var(--card, white);box-shadow:0 12px 35px #25384c0c;padding:clamp(13px,3%,26px);font:500 13px/1.5 var(--font-sans, system-ui)}
.tti,.tti *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
.tti .ttseg{display:flex;gap:3px;flex-wrap:wrap;padding:4px;background:var(--muted, #f1f4f3);border-radius:var(--radius, 13px);width:fit-content;max-width:100%}
.tti .ttseg button{border:0;background:transparent;color:var(--muted-foreground, #52605c);padding:8px 16px;min-height:35px}
.tti .ttseg button[aria-pressed=true]{background:var(--card, white);color:var(--foreground, #132e28);box-shadow:0 1px 4px #12271a17}
.tti .ttseg button:disabled,.tti button:disabled{cursor:wait;opacity:.65}
@container(max-width:400px){.tti .ttseg{width:100%}.tti .ttseg button{padding:7px 8px;flex:auto}}
.tti .rail{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.tti small{color:var(--muted-foreground, #576672);font-size:12px}
.tti h3{font:650 25px/1.2 var(--font-sans, system-ui);letter-spacing:-.04em;color:inherit;margin:5px 0 17px}
.tti .metric{font-size:clamp(22px,5cqw,32px);letter-spacing:-.05em;font-weight:600;font-variant-numeric:tabular-nums}
.tti button{font:inherit;background:var(--card, white);color:inherit;border:1px solid var(--border, #dfe5e7);border-radius:var(--radius, 10px);padding:9px 12px;cursor:pointer;min-height:40px}
.tti button:focus-visible{outline:3px solid #375afa;outline-offset:2px}
.tti button[aria-pressed=true]{background:var(--primary, #142627);color:var(--primary-foreground, white);border-color:transparent}
.tti .ttipair{display:grid;grid-template-columns:1.5fr 1fr;gap:12px;margin-top:14px}
.tti .tile{border:1px solid var(--border, #e3e8eb);border-radius:var(--radius, 16px);padding:16px;min-width:0}
.tti .item{padding:10px 0;border-top:1px solid var(--border, #eef1f2)}
.tti .draw{transition:width .45s,transform .4s,background .35s;transform-origin:bottom}
.tti output{display:block;margin-top:14px;background:var(--muted, #f2f6f6);border-radius:var(--radius, 10px);padding:12px;overflow-wrap:anywhere}
@container(max-width:510px){.tti .ttipair{grid-template-columns:1fr}.tti .tile{padding:12px}}
@media(prefers-reduced-motion:reduce){.tti .draw{transition:none}}

.tti :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.tti,.tti *,.tti *::before,.tti *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <small>{eyebrow}</small>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function ServiceGrid({
  days = [
    99.99, 100, 100, 100, 99.98, 100, 99.74, 100, 100, 100, 100, 100, 100, 100,
    100, 100, 100, 98.3, 99.99, 100, 100, 100, 100, 100, 100, 100, 100, 100,
  ],
  target = 99.9,
  onInvestigate,
  onDay,
}: {
  days?: number[];
  target?: number;
  onDay?: (day: number) => void;
  onInvestigate?: (day: number) => void;
} = {}) {
  const [index, select] = useState(0),
    [only, filter] = useState(false),
    [detail, open] = useState(false);
  const bad = days.filter((x) => x < target).length;
  const at =
    index < days.length && (!only || days[index] < target)
      ? index
      : only && bad
        ? days.findIndex((x) => x < target)
        : 0;
  return (
    <Panel title="Availability" eyebrow="Platform · API">
      {!days.length ||
      !Number.isFinite(target) ||
      target < 0 ||
      target > 100 ||
      days.some((n) => !Number.isFinite(n) || n > 100 || n < 0) ? (
        <output>Supply daily percentages and a target from 0 to 100.</output>
      ) : (
        <>
          <div className="rail">
            <div className="metric">
              {(days.reduce((a, b) => a + b, 0) / days.length).toFixed(3)}%
            </div>
            <button
              type="button"
              aria-pressed={only}
              onClick={() => {
                filter(!only);
                open(false);
                const day =
                  !only && bad ? days.findIndex((v) => v < target) : 0;
                select(day);
                onDay?.(day + 1);
              }}
            >
              Below target
            </button>
          </div>
          <small>
            {bad} of {days.length} days below {target}%
          </small>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(40px,1fr))",
              gap: 5,
              marginTop: 18,
            }}
          >
            {days.map((v, i) =>
              only && v >= target ? null : (
                <button
                  type="button"
                  key={i}
                  aria-label={"Day " + (i + 1)}
                  aria-pressed={at === i}
                  className="draw"
                  style={{
                    padding: 3,
                    background:
                      at === i ? "var(--primary,#192431)" : v < target ? "#ffd3c0" : "#bcf0dc",
                    color: at === i ? "var(--primary-foreground,white)" : "#192431",
                    border: 0,
                  }}
                  onClick={() => {
                    select(i);
                    onDay?.(i + 1);
                    open(false);
                  }}
                >
                  {i + 1}
                  {v < target ? "!" : ""}
                </button>
              ),
            )}
          </div>
          {only && !bad ? (
            <output>Every day met the target.</output>
          ) : (
            days[at] != null && (
              <>
                <output>
                  Day {at + 1} · {days[at]}% available ·{" "}
                  {days[at] < target ? "Below target" : "Met target"}
                  {detail
                    ? " · Estimated downtime " +
                      ((100 - days[at]) * 14.4).toFixed(1) +
                      " minutes"
                    : ""}
                </output>
                <button
                  type="button"
                  style={{ marginTop: 12 }}
                  onClick={() => {
                    open(!detail);
                    if (!detail) onInvestigate?.(at + 1);
                  }}
                >
                  {detail ? "Hide estimate" : "Estimate downtime"}
                </button>
              </>
            )
          )}
        </>
      )}
    </Panel>
  );
}
