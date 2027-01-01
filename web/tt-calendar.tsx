"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarDays } from "lucide-react";
type Appointments = Record<string, string>;
const sample: Appointments = {
  "2027-02-01T10": "Planning",
  "2027-02-02T12": "Studio",
  "2027-02-03T09": "Research",
  "2027-02-04T11": "Lunch",
  "2027-02-05T10": "Critique",
  "2027-02-03T13": "1:1",
  "2027-02-06T14": "Run",
};
const hour = (h: number) => String(h).padStart(2, "0") + ":00";
const format = (date: Date, options: Intl.DateTimeFormatOptions) =>
  date.toLocaleDateString("en-GB", { ...options, timeZone: "UTC" });
export default function Calendar({
  start = "2027-02-01",
  initialEvents = start === "2027-02-01" ? sample : {},
  onChange,
}: {
  start?: string;
  initialEvents?: Appointments;
  onChange?: (events: Appointments) => void;
}) {
  const [week, move] = useState(0),
    [day, select] = useState(2),
    [time, pick] = useState(11),
    [all, expand] = useState(false);
  const [events, update] = useState(initialEvents),
    [name, rename] = useState("Design review"),
    [notice, announce] = useState("");
  const days = Array.from(
    { length: 7 },
    (_, i) =>
      new Date(Date.parse(start + "T00:00:00Z") + (week * 7 + i) * 86400000),
  );
  const key = (i: number, h: number) =>
    days[i].toISOString().slice(0, 10) + "T" + hour(h).slice(0, 2);
  const selected = key(day, time);
  const hours = Array.from(
    { length: all ? 24 : 6 },
    (_, i) => i + (all ? 0 : 9),
  );
  function save() {
    const next = { ...events };
    if (events[selected]) delete next[selected];
    else next[selected] = name.trim();
    update(next);
    onChange?.(next);
    announce(events[selected] ? "Removed" : "Added");
  }
  const period = (i: number) =>
    format(days[i], { month: "long", year: "numeric" });
  return (
    <div className="ttweek">
      <style>{styles}</style>
      <div className="twtop">
        <CalendarDays size={20} />
        <strong>
          {period(0) === period(6)
            ? period(0)
            : format(days[0], { month: "short" }) + " – " + period(6)}
        </strong>
        {[-1, 1].map((n) => (
          <button
            key={n}
            aria-label={n < 0 ? "Previous week" : "Next week"}
            onClick={() => {
              move(week + n);
              announce("");
            }}
          >
            {n < 0 ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        ))}
      </div>
      <div className="twgrid">
        <span />
        {days.map((date, i) => (
          <button
            key={i}
            className="twdate"
            aria-label={format(date, { dateStyle: "full" })}
            aria-pressed={day === i}
            onClick={() => {
              select(i);
              announce("");
            }}
          >
            {format(date, { weekday: "short" })}
            <b>{date.getUTCDate()}</b>
          </button>
        ))}
        {hours.map((h) => (
          <div key={h} style={{ display: "contents" }}>
            <span>{hour(h)}</span>
            {days.map((date, i) => {
              const id = key(i, h),
                event = events[id];
              return (
                <button
                  key={id}
                  data-day={day === i}
                  className="twslot"
                  aria-pressed={id === selected}
                  aria-label={[
                    format(date, { dateStyle: "medium" }),
                    hour(h),
                    event || "Available",
                  ].join(" ")}
                  onClick={() => {
                    select(i);
                    pick(h);
                    announce("");
                  }}
                >
                  {event ? (
                    <span className={"tone" + ((i + h) % 4)}>{event}</span>
                  ) : id === selected ? (
                    "+"
                  ) : null}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <b>
          {format(days[day], {
            weekday: "short",
            day: "numeric",
            month: "short",
          })}{" "}
          · {hour(time)}
        </b>
        {events[selected] ? (
          <span>{events[selected]}</span>
        ) : (
          <input
            aria-label="Event name"
            value={name}
            maxLength={52}
            onChange={(e) => rename(e.target.value)}
          />
        )}
        <button disabled={!events[selected] && !name.trim()}>
          {events[selected] ? "Remove" : "Add event"}
        </button>
      </form>
      <div className="twfoot">
        <button
          aria-expanded={all}
          onClick={() => {
            if (all && (time < 9 || time > 14)) pick(11);
            expand(!all);
            announce("");
          }}
        >
          {all ? "Show core hours" : "Show all 24 hours"}
        </button>
        <span role="status">{notice}</span>
      </div>
    </div>
  );
}
const styles = `
.ttweek{container-type:inline-size;background:var(--card, white);color:var(--card-foreground, #202123);font:13px/1.4 var(--font-sans, Inter,system-ui,sans-serif);letter-spacing:-.02em;border:1px solid var(--border, #e5e6e9);border-radius:var(--radius, 18px);padding:clamp(12px,2vw,23px);box-shadow:0 12px 30px -19px #111a2628;text-align:left}
.ttweek *{box-sizing:border-box}
.ttweek :is(button,input){display:block;text-align:center;font:inherit;letter-spacing:inherit;color:inherit;padding:0;margin:0;cursor:pointer;background:transparent;border:none}
.ttweek button:hover{background:var(--muted, #f5f6f9)}
.ttweek :focus-visible{outline:2px solid #3554d6;outline-offset:-2px}
.ttweek .twtop,.ttweek .twfoot,.ttweek form{display:flex;align-items:center;gap:8px;margin:0}
.twtop strong{font-size:18px;font-weight:610;letter-spacing:-.04em;margin-right:auto}
.ttweek .twtop button{display:grid;place-items:center;width:32px;height:32px;border:1px solid var(--border, #e7e7ea);border-radius:var(--radius, 8px)}
.twgrid{display:grid;grid-template-columns:46px repeat(7,minmax(0,1fr));margin:15px 0 18px;max-height:410px;overflow:auto;scrollbar-width:thin}
.twgrid>span,.twgrid>div>span{font-size:11px;font-variant-numeric:tabular-nums;color:var(--muted-foreground, #747581);align-self:center}
.ttweek .twdate,.twgrid>span{position:sticky;top:0;background:var(--card, white);z-index:1;color:var(--muted-foreground, #72757c);font-size:11px;padding-bottom:8px}
.ttweek button.twdate{display:block;min-width:0}.ttweek .twdate b{display:grid;place-items:center;color:var(--foreground, #17191c);font-size:14px;font-weight:540;border-radius:50%;width:27px;height:27px;margin:3px auto 0}
.twdate[aria-pressed=true] b{background:var(--primary, #191a1e);color:var(--primary-foreground, white)}
.ttweek .twslot{height:44px;min-width:0;border-top:1px solid var(--border, #ededf1);border-left:1px solid var(--border, #ededf1);font-size:12px;color:var(--muted-foreground, #3652d8)}
.ttweek .twslot[data-day=true]{background:var(--muted, #fafaff)}
.ttweek .twslot[aria-pressed=true]{box-shadow:inset 0 0 0 1.5px #4663e6;border-radius:var(--radius, 7px);background:var(--muted, #eef2ff);font-size:17px}
.ttweek button.twslot{display:block}.twslot span{margin:2px;display:block;line-height:36px;font-weight:550;font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;letter-spacing:-.02em;text-align:left;padding:0 6px;border-radius:5px;border-left:2px solid}
.ttweek .tone0{background:var(--muted, #fff0d9);color:var(--muted-foreground, #905409)}.ttweek .tone1{background:var(--muted, #e1f4ed);color:var(--muted-foreground, #14735b)}.ttweek .tone2{background:var(--muted, #e2ebf8);color:var(--muted-foreground, #1554b2)}.ttweek .tone3{background:var(--muted, #e2efff);color:var(--muted-foreground, #275897)}
.ttweek form{border-top:1px solid var(--border, #efeff2);padding-top:18px;flex-wrap:wrap}
.ttweek form b{font-weight:540;margin-right:auto}
.ttweek form input,.ttweek form span{width:min(175px,50%);padding:9px 10px;border:1px solid var(--border, #e6e7ea);border-radius:var(--radius, 9px);cursor:text;overflow-wrap:anywhere}
.ttweek form button{background:var(--primary, #191a1c);color:var(--primary-foreground, white);border-radius:var(--radius, 9px);padding:10px 14px;font-weight:540}
.ttweek form button:hover{background:var(--primary, #353638)}
.ttweek .twfoot{margin-top:12px;color:var(--muted-foreground, #656975);font-size:12px;justify-content:space-between}
@container(max-width:550px){
.twgrid{grid-template-columns:repeat(7,minmax(0,1fr))}
.twgrid>span{display:none}
.twgrid>div>span{grid-column:1/3}
.ttweek button.twslot{display:none}
.ttweek button.twslot[data-day=true]{display:block;grid-column:3/8;border-left:none;background:var(--card, #fff)}
.twslot span{font-size:13px}
.ttweek form b{width:100%}
.ttweek form input,.ttweek form span{min-width:0;flex:1}
.ttweek form button{padding-inline:10px}
.twtop strong{font-size:16px}
}

.ttweek :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttweek,.ttweek *,.ttweek *::before,.ttweek *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
