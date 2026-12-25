"use client";
import { useState } from "react";
import { Store } from "lucide-react";
export type DailyTotals = {
  day: string;
  visits: number;
  carts: number;
  orders: number;
};
const sample: DailyTotals[] = [
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
  "Sun",
].map((day, i) => ({
  day,
  visits: [82, 117, 95, 134, 168, 91, 144][i],
  carts: [52, 60, 67, 81, 90, 60, 98][i],
  orders: [9, 14, 15, 23, 26, 8, 21][i],
}));
const metrics = ["visits", "carts", "orders"] as const;
type Metric = (typeof metrics)[number];
export default function Dashboard({
  data = sample,
  period = "Sample week",
  onInspect,
}: {
  data?: DailyTotals[];
  period?: string;
  onInspect?: (day: DailyTotals, metric: Metric) => void;
} = {}) {
  const [metric, setMetric] = useState<Metric>("visits"),
    [day, setDay] = useState<string>();
  const active =
    data.find((row) => row.day === day) ?? data[Math.min(4, data.length - 1)];
  const max = Math.max(1, ...data.map((row) => row[metric]));
  const fmt = (n: number) => n.toLocaleString("en-US");
  return (
    <div role="region" className="ttfield" aria-label="Store analytics">
      <style>{`
.ttfield {
  width: min(100%, 824px);
  container-type: inline-size;
  background: var(--card, white);
  color: var(--card-foreground, #162a2a);
  font: 14px/1.4 var(--font-sans, system-ui);
  border: 1px solid var(--border, #e2e7e5);
  border-radius: var(--radius, 18px);
  text-align: left;
  box-shadow: 0 10px 28px #24332d0b;
}
.ttfield * {
  box-sizing: border-box;
  min-width: 0;
  overflow-wrap: anywhere;
}
.ttfield .ttfield-inner {
  padding: 25px;
}
.ttfield .ttfieldheader,
.ttfield .ttfield-totals,
.ttfield .ttfieldfooter {
  display: flex;
  align-items: center;
  gap: 10px;
}
.ttfield .ttfieldheader {
  font-weight: 600;
  font-size: 18px;
  letter-spacing: -0.6px;
}
.ttfield small {
  font-size: 13px;
  color: var(--muted-foreground, #586c69);
  font-weight: 450;
  letter-spacing: 0;
}
.ttfield .ttfieldheader small {
  margin-left: auto;
}
.ttfield button {
  background: none;
  border: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  padding: 0;
}
.ttfield button:focus-visible {
  outline: 2px solid #1366c2;
  outline-offset: 2px;
}
.ttfield .ttfield-totals {
  margin: 22px 0;
  align-items: stretch;
}
.ttfield .ttfield-totals button {
  flex: 1;
  border: 1px solid var(--border, #e2e8e6);
  border-radius: var(--radius, 12px);
  text-align: left;
  padding: 12px 15px;
  font-size: 13px;
  display: block;
  text-transform: capitalize;
}
.ttfield .ttfield-totals button:hover {
  background: var(--muted, #edf5f3);
}
.ttfield .ttfield-totals button[aria-pressed="true"] {
  background: var(--primary, #113e37);
  color: var(--primary-foreground, white);
  border-color: #113e37;
}
.ttfield strong {
  display: block;
  font-size: 28px;
  font-weight: 600;
  letter-spacing: -1px;
  font-variant-numeric: tabular-nums;
}
.ttfield .ttfield-bars {
  display: flex;
  overflow: auto;
  padding: 5px;
  gap: 6px;
}
.ttfield .ttfield-bars button {
  flex: 1;
  min-width: 45px;
  height: 205px;
  display: flex;
  align-items: center;
  justify-content: end;
  flex-direction: column;
  gap: 7px;
  font-size: 12px;
  font-weight: 550;
}
.ttfield .ttfield-bars button i {
  width: 70%;
  max-width: 56px;
  background: var(--muted, #d0e5df);
  border-radius: 6px 6px 1px 1px;
}
.ttfield .ttfield-bars button:hover i {
  background: #82b8a9;
}
.ttfield .ttfield-bars button[aria-pressed="true"] i {
  background: repeating-linear-gradient(
    -48deg,
    #136354 0px 4px,
    #277867 4px 6px
  );
}
.ttfield .ttfield-bars button[aria-pressed="true"] {
  color: var(--foreground, #105444);
  font-weight: 750;
}
.ttfield .ttfieldfooter {
  padding: 15px 18px;
  margin-top: 18px;
  background: var(--muted, #f3f7f5);
  border-radius: var(--radius, 12px);
  justify-content: space-between;
}
.ttfield .ttfieldfooter b {
  font-size: 16px;
  display: block;
  letter-spacing: -0.3px;
}
.ttfield .ttfieldfooter strong {
  font-size: 23px;
}
.ttfield .ttfieldfooter div:last-child {
  text-align: right;
}
@media (prefers-reduced-motion: no-preference) {
  .ttfield .ttfield-bars i {
    transition: height 0.38s cubic-bezier(0.2, 0.8, 0.2, 1);
  }
}
@container (max-width:520px) {
  .ttfield .ttfield-inner {
    padding: 15px 12px;
  }
  .ttfield .ttfieldheader {
    font-size: 15px;
    gap: 6px;
  }
  .ttfield .ttfield-totals {
    gap: 4px;
    margin: 16px 0;
  }
  .ttfield .ttfield-totals button {
    padding: 9px 7px;
    font-size: 12px;
  }
  .ttfield strong {
    font-size: 21px;
  }
  .ttfield .ttfield-bars {
    gap: 2px;
  }
  .ttfield .ttfield-bars button {
    min-width: 26px;
    font-size: 11px;
    height: 165px;
  }
  .ttfield .ttfield-bars button i {
    width: 80%;
  }
  .ttfield .ttfieldfooter {
    padding: 12px;
    margin-top: 12px;
  }
  .ttfield .ttfieldfooter b {
    font-size: 13px;
  }
  .ttfield .ttfieldfooter strong {
    font-size: 18px;
  }
  .ttfield small {
    font-size: 11px;
  }
}

.ttfield :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttfield,.ttfield *,.ttfield *::before,.ttfield *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttfield-inner">
        <div className="ttfieldheader">
          <Store size={18} />
          Store activity<small>{period}</small>
        </div>
        {!active ? (
          <p>No activity for this period.</p>
        ) : (
          <>
            <div className="ttfield-totals">
              {metrics.map((k) => (
                <button
                  type="button"
                  key={k}
                  aria-label={k[0].toUpperCase() + k.slice(1)}
                  aria-pressed={k === metric}
                  onClick={() => {
                    setMetric(k);
                    onInspect?.(active, k);
                  }}
                >
                  {k}
                  <strong>
                    {fmt(data.reduce((sum, row) => sum + row[k], 0))}
                  </strong>
                </button>
              ))}
            </div>
            <div
              className="ttfield-bars"
              role="group"
              aria-label={"Daily " + metric}
            >
              {data.map((row) => (
                <button
                  key={row.day}
                  type="button"
                  aria-label={row.day + " " + row[metric]}
                  aria-pressed={row === active}
                  onClick={() => {
                    setDay(row.day);
                    onInspect?.(row, metric);
                  }}
                >
                  {fmt(row[metric])}
                  <i style={{ height: (row[metric] / max) * 70 + "%" }} />
                  {row.day}
                </button>
              ))}
            </div>
            <div className="ttfieldfooter" aria-live="polite">
              <div>
                <b>
                  {active.day} · {fmt(active[metric])} {metric}
                </b>
                <small>
                  {fmt(active.orders)} orders from {fmt(active.visits)} visits
                </small>
              </div>
              <div>
                <strong>
                  {active.visits
                    ? ((100 * active.orders) / active.visits).toFixed(1) + "%"
                    : "—"}
                </strong>
                <small>Conversion</small>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
