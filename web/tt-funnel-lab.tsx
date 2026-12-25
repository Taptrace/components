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

export default function FunnelLab({
  initialSegment,
  onSegment,
  segments = { Mobile: [820, 605, 290, 242], Desktop: [730, 560, 500, 386] },
  names = ["Product", "Cart", "Payment", "Receipt"],
}: {
  initialSegment?: string;
  onSegment?: (segment: string) => void;
  segments?: Record<string, number[]>;
  names?: string[];
} = {}) {
  const [which, set] = useState(initialSegment ?? Object.keys(segments)[0]),
    [chosenStep, inspect] = useState(1);
  const active = Object.hasOwn(segments, which)
    ? which
    : Object.keys(segments)[0];
  const data = segments[active] || [],
    step = chosenStep < data.length ? chosenStep : 1,
    loss = data[step - 1] - data[step];
  const valid = (values: number[]) =>
    values.length >= 2 &&
    values.length === names.length &&
    values.every(
      (v, i) => Number.isSafeInteger(v) && v >= 0 && (!i || v <= values[i - 1]),
    );
  const percent = (lost: number, count: number) =>
    count ? ((100 * lost) / count).toFixed(1) + "%" : "No baseline";
  return (
    <Panel title="Where do people leave?" eyebrow="Conversion · Checkout">
      <style>{`
.tti .ttfGraph{display:grid;grid-template-columns:1.35fr 1fr;gap:18px;align-items:start;margin-top:18px}
.tti .ttfStage{display:grid;gap:4px}
.tti .ttfLabel,.tti .ttfStep,.tti .ttfCompare{display:flex;align-items:center;justify-content:space-between;gap:8px}
.tti .ttfLabel{margin:0 10px 8px}
.tti .ttfStep{width:100%;padding:13px 11px;color:var(--foreground, #192427);border:1px solid transparent;font-variant-numeric:tabular-nums}
.tti button.ttfStep[aria-pressed=true]{border-color:var(--border, #b7c8fd);background:var(--muted, #eff3ff);color:var(--foreground, #182755)}
.tti button.ttfStep:hover{background:var(--muted, #f4f6ff)}
.tti .ttfStep>span:first-child{flex:1;text-align:left}
.tti .ttfBar{display:block;background:var(--muted, #e5eaf1);height:11px;border-radius:4px;margin-top:8px;overflow:hidden}
.tti .ttfBar i{display:block;background:#90aaf1;height:100%;border-radius:4px}
.tti [aria-pressed=true] .ttfBar i{background:var(--primary, #345be8)}
.tti .ttfStep b{width:58px;text-align:right}
.tti .ttfDetails{background:#182858;border-radius:var(--radius, 16px);padding:20px;color:#fff;font-variant-numeric:tabular-nums}
.tti .ttfDetails .metric{font-size:clamp(28px,6cqw,48px);line-height:1.1;letter-spacing:-.055em;margin:16px 0 6px}
.tti .ttfDetails small{color:#d0dcff}
.tti .ttfDetails output{padding:0;background:transparent;color:inherit;margin:0 0 22px}
.tti .ttfCompare{padding:8px 0;border-top:1px solid #ffffff28}
.tti .ttfCompare[data-current=true]{color:#c7f2ff;font-weight:700}
.tti .ttfTotal{display:flex;align-items:baseline;gap:8px;margin:18px 0 5px}
@container(max-width:560px){.tti .ttfGraph{grid-template-columns:1fr;gap:12px}.tti .ttfStep{padding:9px}.tti .ttfDetails{padding:16px}}
`}</style>
      <div className="ttseg">
        {Object.keys(segments).map((k) => (
          <button
            type="button"
            aria-pressed={active === k}
            key={k}
            onClick={() => {
              set(k);
              onSegment?.(k);
            }}
          >
            {k}
          </button>
        ))}
      </div>
      {!valid(data) ? (
        <output>Supply consecutive counts for each step.</output>
      ) : (
        <>
          <div className="ttfTotal">
            <b className="metric">
              {data[0]
                ? Math.round((100 * data[data.length - 1]) / data[0]) + "%"
                : "—"}
            </b>
            <small>completed checkout</small>
          </div>
          <div className="ttfGraph">
            <div className="ttfStage">
              <div className="ttfLabel">
                <small>Select a step</small>
                <small>Reached</small>
              </div>
              {data.map((n, i) => {
                const body = (
                  <>
                    <span>
                      {names[i]}
                      <span className="ttfBar">
                        <i
                          className="draw"
                          style={{ width: (100 * n) / (data[0] || 1) + "%" }}
                        />
                      </span>
                    </span>
                    <b>{n.toLocaleString("en")}</b>
                  </>
                );
                return i ? (
                  <button
                    key={i}
                    type="button"
                    aria-label={names[i]}
                    aria-description={n + " reached this step"}
                    className="ttfStep"
                    aria-pressed={step === i}
                    onClick={() => inspect(i)}
                  >
                    {body}
                  </button>
                ) : (
                  <div className="ttfStep" key={i}>
                    {body}
                  </div>
                );
              })}
            </div>
            <div className="ttfDetails">
              <output>
                <small>
                  {names[step - 1]} to {names[step]} · {active}
                </small>
                <span className="metric" style={{ display: "block" }}>
                  {percent(loss, data[step - 1])}
                </span>
                {loss} of {data[step - 1]} left at this step.
              </output>
              {Object.entries(segments).map(([key, values]) => (
                <div
                  className="ttfCompare"
                  data-current={key === active}
                  key={key}
                >
                  <span>{key}</span>
                  <b>
                    {valid(values)
                      ? percent(
                          values[step - 1] - values[step],
                          values[step - 1],
                        )
                      : "Check counts"}
                  </b>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </Panel>
  );
}

