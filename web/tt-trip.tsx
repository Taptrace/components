"use client";
import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
type Plan = { time: string; name: string; place: string; note?: string };
type Day = { label: string; plans: Plan[] };
const sample: Day[] = [
  {
    label: "Thursday",
    plans: [
      {
        time: "13:10",
        name: "Arrival",
        place: "Central station",
        note: "Meet by the ticket office.",
      },
      {
        time: "15:00",
        name: "Check in",
        place: "Garden apartment",
        note: "The entrance faces the courtyard.",
      },
      {
        time: "17:00",
        name: "Food walk",
        place: "Market square",
        note: "Meet the guide by the fountain.",
      },
    ],
  },
  {
    label: "Friday",
    plans: [
      { time: "09:30", name: "Breakfast", place: "Olive courtyard" },
      { time: "11:00", name: "Gallery tour", place: "North entrance" },
      { time: "15:00", name: "Return train", place: "Platform 4" },
    ],
  },
];
function interval(from: string, to: string) {
  const mins = (v: string) => Number(v.slice(0, 2)) * 60 + Number(v.slice(3));
  const diff = mins(to) - mins(from);
  return diff < 0
    ? "Check order"
    : [
        diff >= 60 ? Math.floor(diff / 60) + "h" : "",
        diff % 60 || !diff ? (diff % 60) + "m" : "",
      ]
        .filter(Boolean)
        .join(" ") + " between starts";
}
function City() {
  return (
    <svg
      viewBox="0 0 320 300"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax slice"
    >
      <circle cx="234" cy="95" r="68" fill="#ffe68d" />
      <path fill="#d99274" d="M0 64Q90 90 155 140T320 155V300H0" />
      <path fill="#599a9a" d="M0 174H320V300H0z" />
      <path
        stroke="#ffd896"
        strokeWidth="3"
        d="M180 190h74m-47 10h70m-56 16h38m-60 7h55"
      />
      <path d="M0 236L320 286V300H0" fill="#173c43" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * 48 - 12} ${67 + i * 26})`}>
          <path
            d="M0 0H48V170H0z"
            fill={["#fff0cd", "#ed7548", "#fff9df", "#e9ae5a", "#fff3ce"][i]}
          />
          <path fill="#ad4231" d="M-3 0L13 -17H36L51 0Z" />
          {[0, 1, 2, 3, 4, 5].map((n) => (
            <rect
              key={n}
              x={8 + (n % 2) * 21}
              y={11 + Math.floor(n / 2) * 28}
              width="9"
              height="16"
              fill="#264846"
            />
          ))}
        </g>
      ))}
      <path d="M0 274L320 239V300H0Z" fill="#24403d" />
      <path
        d="M0 289L320 250M48 300L320 259"
        stroke="#ffe0b1"
        strokeWidth="2"
      />
      <path d="M0 98L320 53M0 59L320 134" stroke="#2c4942" />
      <g className="tram">
        <path d="M93 76L151 159" stroke="#243b37" strokeWidth="4" />
        <rect
          x="65"
          y="151"
          width="118"
          height="113"
          rx="13"
          fill="#ffb91f"
          stroke="#293c38"
          strokeWidth="5"
        />
        <rect x="59" y="148" width="130" height="13" rx="6" fill="#27423c" />
        <rect x="65" y="161" width="118" height="55" fill="#fff5da" />
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={70 + 38 * i}
            y="168"
            width="32"
            height="40"
            rx="4"
            fill="#204044"
          />
        ))}
        <circle
          cx="124"
          cy="238"
          r="10"
          stroke="#b56b26"
          strokeWidth="3"
          fill="#fff6de"
        />
        <rect x="58" y="254" width="133" height="12" rx="5" fill="#183437" />
      </g>
    </svg>
  );
}
export default function Trip({
  destination = "Lisbon",
  days = sample,
  art,
}: {
  destination?: string;
  days?: Day[];
  art?: React.ReactNode;
}) {
  const [index, pick] = useState(0),
    [open, expand] = useState(-1);
  const day = days[index] ?? days[0];
  return (
    <div className="ttaway">
      <style>{`
        .ttaway {
          container-type: inline-size;
          color: var(--card-foreground, #203933);
          font:
            14px/1.45 var(--font-sans, system-ui,
            sans-serif);
          width: 100%;
          background-color: var(--card, transparent);
        }
        .ttaway * {
          box-sizing: border-box;
          min-width: 0;
        }
        .ttaway .postcard {
          display: grid;
          grid-template-columns: 40% 1fr;
          border: 1px solid var(--border, #e1e4df);
          border-radius: var(--radius, 20px);
          overflow: hidden;
          background: var(--card, #fff);
        }
        .ttaway .city {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: var(--muted, #ffccb0);
          overflow: hidden;
        }
        .ttaway .city div {
          padding: 24px 24px 0;
          z-index: 1;
          font-size: 12px;
          font-weight: 600;
        }
        .ttaway .city strong {
          display: block;
          font:
            normal 8cqw/1.1 Georgia,
            serif;
          letter-spacing: -0.065em;
          margin-top: 6px;
          overflow-wrap: anywhere;
        }
        .ttaway .city svg {
          display: block;
          width: 100%;
          margin-top: -4%;
        }
        .ttaway .tram {
          animation: ttArrive 0.85s cubic-bezier(0.2, 0.7, 0.3, 1) both;
        }
        @keyframes ttArrive {
          from {
            transform: translate(70px, -7px);
          }
          to {
            transform: translate(0);
          }
        }
        .ttaway .list {
          padding: 25px;
          align-self: center;
        }
        .ttaway .daysToggle {
          display: flex;
          flex-wrap: wrap;
          background: var(--muted, #f3f4ef);
          border-radius: var(--radius, 13px);
          padding: 4px;
          gap: 4px;
          margin-bottom: 18px;
        }
        .ttaway button {
          font: inherit;
          cursor: pointer;
          border: 0;
          background: none;
          color: inherit;
        }
        .ttaway button:focus-visible {
          outline: 2px solid #2457ff;
          outline-offset: 2px;
        }
        .ttaway .daysToggle button {
          flex: auto;
          padding: 10px;
          border-radius: var(--radius, 10px);
          font-weight: 550;
        }
        .ttaway .daysToggle button[aria-pressed="true"] {
          background: var(--card, white);
          box-shadow: 0 1px 5px #27342c1f;
        }
        .ttaway .plan {
          display: grid;
          align-items: center;
          grid-template-columns: 49px 12px 1fr 18px;
          gap: 11px;
          text-align: left;
          width: 100%;
          padding: 14px 0;
        }
        .ttaway .plan strong {
          font-size: 16px;
          letter-spacing: -0.35px;
        }
        .ttaway .plan i {
          border: 2px solid #277166;
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        .ttaway .plan:hover strong {
          text-decoration: underline;
        }
        .ttaway .plan[aria-expanded="true"] svg {
          transform: rotate(180deg);
        }
        .ttaway .plan time {
          font-variant-numeric: tabular-nums;
        }
        .ttaway .gap {
          margin-left: 64px;
          padding: 6px 0 6px 16px;
          font-size: 12px;
          color: var(--muted-foreground, #616d65);
          border-left: 1px dashed #9eaea7;
        }
        .ttaway .place {
          margin: 0 0 8px 60px;
          background: var(--muted, #f1f6f3);
          padding: 12px;
          border-radius: var(--radius, 10px);
          font-size: 13px;
        }
        .ttaway .place b {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-bottom: 2px;
        }
        @container (max-width:560px) {
          .ttaway .postcard {
            display: block;
          }
          .ttaway .city {
            flex-direction: row;
            align-items: center;
          }
          .ttaway .city div {
            padding: 16px;
          }
          .ttaway .city strong {
            font-size: 11cqw;
          }
          .ttaway .city svg {
            width: 47%;
            flex-shrink: 0;
            margin: 0;
          }
          .ttaway .list {
            padding: 15px;
          }
          .ttaway .plan {
            gap: 7px;
          }
          .ttaway .gap {
            margin-left: 60px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ttaway .tram {
            animation: none;
          }
        }

.ttaway :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttaway,.ttaway *,.ttaway *::before,.ttaway *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="postcard">
        <div className="city">
          <div>
            My itinerary<strong>{destination}</strong>
          </div>
          {art ?? <City />}
        </div>
        <div className="list">
          <div className="daysToggle">
            {days.map((v, i) => (
              <button
                type="button"
                aria-pressed={v === day}
                key={i}
                onClick={() => {
                  pick(i);
                  expand(-1);
                }}
              >
                {v.label}
              </button>
            ))}
          </div>
          {!day?.plans.length && "No plans yet."}
          {day?.plans.map(({ time, name, place, note }, i) => (
            <div key={i}>
              {i > 0 && (
                <div className="gap">
                  {interval(day.plans[i - 1].time, time)}
                </div>
              )}
              <button
                type="button"
                className="plan"
                aria-expanded={i === open}
                onClick={() => expand(i === open ? -1 : i)}
              >
                <time>{time}</time>
                <i />
                <strong>{name}</strong>
                <ChevronDown aria-hidden size={16} />
              </button>
              {open === i && (
                <div className="place">
                  <b>
                    <MapPin size={14} />
                    {place}
                  </b>
                  {note}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
