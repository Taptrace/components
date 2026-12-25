"use client";
import { useState } from "react";
import { Minus, Plus, RotateCcw } from "lucide-react";
type Props = {
  initialSeats?: number;
  monthlyCents?: number;
  annualCents?: number;
  currency?: string;
  locale?: string;
  onEstimate?: (estimate: {
    seats: number;
    annual: boolean;
    totalCents: number;
  }) => void;
};
export default function Seats({
  initialSeats = 4,
  monthlyCents = 1000,
  annualCents = 9600,
  currency = "USD",
  locale = "en-US",
  onEstimate,
}: Props) {
  const initial = Math.min(40, Math.max(1, Math.round(initialSeats)));
  const [count, set] = useState(initial),
    [annual, change] = useState(false);
  const money = (n: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: n % 100 ? 2 : 0,
    }).format(n / 100);
  const unit = annual ? annualCents : monthlyCents,
    year = count * monthlyCents * 12,
    save = year - count * annualCents;
  function update(seats: number, yearly: boolean) {
    set(seats);
    change(yearly);
    onEstimate?.({
      seats,
      annual: yearly,
      totalCents: seats * (yearly ? annualCents : monthlyCents),
    });
  }
  return (
    <div className="ttquote">
      <style>{`
        .ttquote {
          width: 100%;
          container-type: inline-size;
          color: var(--card-foreground, #191d29);
          font:
            14px/1.5 var(--font-sans, system-ui,
            sans-serif);
          background-color: var(--card, transparent);
        }
        .ttquote * {
          box-sizing: border-box;
          min-width: 0;
        }
        .ttquote .ttquoteLayout {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          border-radius: var(--radius, 20px);
          border: 1px solid var(--border, #e1e4ed);
          background: var(--card, white);
          overflow: hidden;
        }
        .ttquote .ttquoteConfig,
        .ttquote .ttquoteSummary {
          padding: 26px;
        }
        .ttquote .ttquoteSummary {
          background: #152858;
          color: #fff;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 14px;
        }
        .ttquote .ttquoteSummary strong {
          font-weight: 560;
          letter-spacing: -0.06em;
          font-size: clamp(30px, 6cqw, 48px);
          line-height: 1.1;
          overflow-wrap: anywhere;
        }
        .ttquote .ttquoteSummary span {
          color: #d0d9ed;
          font-size: 13px;
        }
        .ttquote .ttquoteSummary b {
          font-size: 13px;
          color: #ceefca;
          border-top: 1px solid #ffffff32;
          padding-top: 12px;
        }
        .ttquote .ttquoteLine,
        .ttquote .ttquotePeriod,
        .ttquote .ttquoteTeam {
          display: flex;
          align-items: center;
          gap: 7px;
        }
        .ttquote .ttquoteLine {
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .ttquote .ttquoteLine strong {
          font-size: 17px;
          letter-spacing: -0.5px;
        }
        .ttquote button {
          background: transparent;
          border: 0;
          color: inherit;
          font: inherit;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          min-height: 36px;
        }
        .ttquote button:focus-visible,
        .ttquote input:focus-visible {
          outline: 2px solid #2854f5;
          outline-offset: 2px;
        }
        .ttquote button:disabled {
          opacity: 0.4;
          cursor: default;
        }
        .ttquote .ttquoteTeam button {
          width: 36px;
          border: 1px solid var(--border, #dddfe5);
          border-radius: 50%;
        }
        .ttquote .ttquoteTeam b {
          width: 28px;
          text-align: center;
          font-size: 17px;
        }
        .ttquote input {
          display: block;
          width: 100%;
          accent-color: #2852df;
          margin: 6px 0 22px;
          cursor: pointer;
        }
        .ttquote .ttquoteMarks {
          display: flex;
          gap: 3px;
          margin-top: 28px;
          align-items: end;
        }
        .ttquote .ttquoteMarks i {
          flex: 1;
          height: 22px;
          border-radius: 3px;
          background: var(--muted, #e6ebf2);
          transition: background 0.18s;
        }
        .ttquote .ttquoteMarks i:nth-child(5n) {
          height: 33px;
        }
        .ttquote .ttquoteMarks .ttquoteOn {
          background: #4165ef;
        }
        .ttquote .ttquotePeriod {
          background: var(--muted, #f1f3f7);
          border-radius: var(--radius, 12px);
          padding: 4px;
        }
        .ttquote .ttquotePeriod button {
          flex: 1;
          border-radius: var(--radius, 9px);
        }
        .ttquote .ttquotePeriod button[aria-pressed="true"] {
          background: var(--card, white);
          box-shadow: 0 2px 4px #19214712;
          font-weight: 600;
        }
        .ttquote .ttquoteReset {
          font-size: 12px;
          color: var(--muted-foreground, #525f73);
          margin-top: 8px;
          padding: 0;
        }
        @container (max-width:540px) {
          .ttquote .ttquoteLayout {
            grid-template-columns: 1fr;
          }
          .ttquote .ttquoteConfig,
          .ttquote .ttquoteSummary {
            padding: 18px;
          }
          .ttquote .ttquoteSummary {
            gap: 9px;
          }
          .ttquote .ttquoteLine strong {
            font-size: 15px;
          }
          .ttquote .ttquoteMarks {
            margin-top: 14px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ttquote .ttquoteMarks i {
            transition: none;
          }
        }

.ttquote :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttquote,.ttquote *,.ttquote *::before,.ttquote *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttquoteLayout">
        <div className="ttquoteConfig">
          <div className="ttquoteLine">
            <strong>Team size</strong>
            <div className="ttquoteTeam">
              <button
                type="button"
                aria-label="Remove seat"
                disabled={count === 1}
                onClick={() => update(count - 1, annual)}
              >
                <Minus size={15} />
              </button>
              <b>{count}</b>
              <button
                type="button"
                aria-label="Add seat"
                disabled={count === 40}
                onClick={() => update(count + 1, annual)}
              >
                <Plus size={15} />
              </button>
            </div>
          </div>
          <div aria-hidden className="ttquoteMarks">
            {Array.from({ length: 40 }, (_, i) => (
              <i key={i} className={i < count ? "ttquoteOn" : ""} />
            ))}
          </div>
          <input
            aria-label="Seats"
            type="range"
            min="1"
            max="40"
            value={count}
            onChange={(e) => update(+e.target.value, annual)}
          />
          <div className="ttquotePeriod">
            {["Monthly", "Annual"].map((text, i) => (
              <button
                type="button"
                key={text}
                aria-pressed={annual === !!i}
                onClick={() => update(count, !!i)}
              >
                {text}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="ttquoteReset"
            onClick={() => update(initial, false)}
          >
            <RotateCcw size={13} />
            Reset estimate
          </button>
        </div>
        <div className="ttquoteSummary" aria-live="polite">
          <span>Estimated {annual ? "annual" : "monthly"} payment</span>
          <strong>{money(count * unit)}</strong>
          <div>
            {count} {count === 1 ? "seat" : "seats"} × {money(unit)} per{" "}
            {annual ? "year" : "month"}
          </div>
          <span>
            {annual
              ? money(Math.round((count * unit) / 12)) +
                " per month, billed annually"
              : money(year) + " over 12 months"}
          </span>
          {save > 0 && (
            <b>
              {annual ? "You save " : "Switch to annual and save "}
              {money(save)} per year
            </b>
          )}
        </div>
      </div>
    </div>
  );
}
