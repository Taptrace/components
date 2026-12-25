"use client";
import { useState, useRef } from "react";
import {
  ChevronRight,
  ChevronLeft,
  Check,
  Minus,
  Plus,
  ScanLine,
} from "lucide-react";
type Scene = "dates" | "reservation" | "pass";
export type Visit = { date: string; time: string; guests: number };
const times = ["10:00", "13:30", "16:00"];
const example = { date: "2027-04-17", time: "13:30", guests: 2 };
const label = (
  iso: string,
  options: Intl.DateTimeFormatOptions = {
    weekday: "short",
    day: "numeric",
    month: "short",
  },
) =>
  new Date(iso + "T00:00Z").toLocaleDateString("en-GB", {
    ...options,
    timeZone: "UTC",
  });
const guests = (n: number) => n + " guest" + (n === 1 ? "" : "s");
const description = (v: Visit) =>
  [label(v.date), v.time, guests(v.guests), "€" + v.guests * 12].join(" · ");
export default function Gallery({
  start = "reservation",
  onStep,
  initialVisit = example,
  onCommit,
}: {
  start?: Scene;
  onStep?: (index: number) => void;
  initialVisit?: Visit;
  onCommit?: (
    action: "reserve" | "update" | "cancel" | "scan",
    visit: Visit,
  ) => Promise<void>;
}) {
  const [scene, show] = useState(start),
    [week, move] = useState(0),
    [draft, edit] = useState(initialVisit);
  const [booked, save] = useState<Visit | null>(
    start === "pass" ? initialVisit : null,
  );
  const [unfold, flip] = useState(false),
    [used, admit] = useState(false),
    [busy, wait] = useState(false),
    [error, report] = useState("");
  const [confirmCancel, askCancel] = useState(false);
  const locked = useRef(false);
  const first = Date.parse(initialVisit.date + "T00:00Z");
  const monday = first - ((new Date(first).getUTCDay() + 6) % 7) * 86400000;
  const dates = Array.from({ length: 7 }, (_, i) =>
    new Date(monday + (7 * week + i) * 86400000).toISOString().slice(0, 10),
  );
  function go(s: Scene) {
    askCancel(false);
    show(s);
    flip(false);
    report("");
    onStep?.(["dates", "reservation", "pass"].indexOf(s));
  }
  async function commit(action: "reserve" | "update" | "cancel" | "scan") {
    if (locked.current || used) return;
    const visit = action === "cancel" || action === "scan" ? booked : draft;
    if (!visit) return;
    locked.current = true;
    wait(true);
    report("");
    try {
      await onCommit?.(action, visit);
      if (action === "scan") {
        admit(true);
        return;
      }
      if (action === "cancel") {
        save(null);
        go("dates");
        return;
      }
      save(visit);
      go("pass");
    } catch {
      report("Couldn’t complete that request. Please try again.");
    } finally {
      locked.current = false;
      wait(false);
    }
  }
  const current = scene === "pass" && booked ? booked : draft;
  return (
    <div className={"mora" + (start === "pass" ? " ttmotion" : "")}>
      <style>{css}</style>
      <div className="mwrap">
        <div className="mposter" aria-hidden="true">
          <div>
            Mōra <span>08 / 12</span>
          </div>
          <b>
            In <br />
            Orbit.
          </b>
          <i />
          <small>EXHIBITION 08 &nbsp; / &nbsp; HALL B</small>
        </div>
        <div className="mbody">
          <div className="mmeta">
            Mōra Gallery <span>Hall B</span>
          </div>
          <h2>
            {scene === "dates"
              ? "Plan your visit"
              : scene === "reservation"
                ? booked
                  ? "Edit your visit"
                  : "Choose admission"
                : used
                  ? "Checked in"
                  : "Visit confirmed"}
          </h2>
          {scene === "dates" ? (
            <>
              <div className="mweek">
                <button
                  disabled={week === 0}
                  aria-label="Previous week"
                  onClick={() => move(week - 1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <b>
                  {label(dates[0], { day: "numeric", month: "short" })} –{" "}
                  {label(dates[6], {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </b>
                <button
                  disabled={week === 11}
                  aria-label="Next week"
                  onClick={() => move(week + 1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
              <div className="mdates">
                {dates.map((date, i) => (
                  <button
                    key={date}
                    aria-label={label(date)}
                    disabled={!i}
                    aria-pressed={draft.date === date}
                    onClick={() => edit({ ...draft, date })}
                  >
                    {label(date, { weekday: "short" }).slice(0, 2)}
                    <b>{Number(date.slice(-2))}</b>
                  </button>
                ))}
              </div>
              <p>Closed Mondays. Admission includes all rooms.</p>
              <button
                className="mmain"
                disabled={!dates.slice(1).includes(draft.date)}
                onClick={() => go("reservation")}
              >
                {dates.slice(1).includes(draft.date)
                  ? "Choose time · " + label(draft.date)
                  : "Choose a date"}
                <ChevronRight size={16} />
              </button>
            </>
          ) : scene === "reservation" ? (
            <>
              {booked && (
                <p className="mheld">Still booked · {description(booked)}</p>
              )}
              <button
                className="mlink"
                disabled={busy}
                onClick={() => go("dates")}
              >
                {label(draft.date)} · Change date
              </button>
              <div className="mtimes">
                {times.map((time, i) => (
                  <button
                    key={time}
                    disabled={!i || busy}
                    aria-pressed={time === draft.time}
                    onClick={() => edit({ ...draft, time })}
                  >
                    {i ? time : "10:00 full"}
                  </button>
                ))}
              </div>
              <div className="mcount">
                <button
                  disabled={draft.guests <= 1 || busy}
                  aria-label="Remove guest"
                  onClick={() => edit({ ...draft, guests: draft.guests - 1 })}
                >
                  <Minus size={14} />
                </button>
                <b>{guests(draft.guests)}</b>
                <button
                  disabled={draft.guests >= 5 || busy}
                  aria-label="Add guest"
                  onClick={() => edit({ ...draft, guests: draft.guests + 1 })}
                >
                  <Plus size={14} />
                </button>
              </div>
              <p>€12 per person · Includes all rooms</p>
              <button
                className="mmain"
                disabled={busy}
                onClick={() => commit(booked ? "update" : "reserve")}
              >
                {busy
                  ? "Saving…"
                  : (booked ? "Update booking" : "Reserve") +
                    " · €" +
                    draft.guests * 12}
              </button>
              {booked && (
                <button
                  className="mlink"
                  disabled={busy}
                  onClick={() => {
                    edit(booked);
                    go("pass");
                  }}
                >
                  Keep original visit
                </button>
              )}
            </>
          ) : (
            <>
              <div className="mpass">
                <div className="mstripe">
                  <b>In Orbit.</b>
                  <span>{current.time}</span>
                </div>
                <div className="mrow">
                  {label(current.date)} · {guests(current.guests)} · €
                  {current.guests * 12}
                </div>
                <div className="mfold" data-open={unfold} aria-hidden={!unfold}>
                  <div>
                    {used ? (
                      <b>
                        <Check size={16} /> Admitted
                      </b>
                    ) : (
                      <>
                        <i />
                        <small>Sample pass · Hall B</small>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <output>
                {used
                  ? "This pass can no longer be scanned."
                  : unfold
                    ? "Present at the door."
                    : "Your booking includes all rooms."}
              </output>
              {used ? (
                <button
                  className="mmain"
                  onClick={() => {
                    admit(false);
                    save(null);
                    edit(initialVisit);
                    move(0);
                    go("dates");
                  }}
                >
                  New pass
                </button>
              ) : confirmCancel ? (
                <div>
                  <p role="status">Cancel this visit? Your pass will no longer work.</p>
                  <button className="mmain" disabled={busy} onClick={() => askCancel(false)}>Keep visit</button>
                  <button className="mlink" disabled={busy} onClick={() => commit("cancel")}>Confirm cancellation</button>
                </div>
              ) : (
                <>
                  <button
                    className="mmain"
                    disabled={busy}
                    onClick={() => (unfold ? commit("scan") : flip(true))}
                  >
                    <ScanLine size={16} />
                    {unfold ? "Simulate scan" : "Show pass"}
                  </button>
                  <div className="mlinks">
                    <button
                      className="mlink"
                      disabled={busy}
                      onClick={() => go("reservation")}
                    >
                      Change time
                    </button>
                    <button
                      className="mlink"
                      disabled={busy}
                      onClick={() => askCancel(true)}
                    >
                      Cancel visit
                    </button>
                  </div>
                </>
              )}
            </>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </div>
  );
}
const css = `
.mora,.mora.ttmotion{container:mora / inline-size;width:100%;max-width:800px;margin:auto;border-radius:var(--radius, 18px);background:var(--card, #fffdf8);border:1px solid var(--border, #e6e3db);color:var(--card-foreground, #201e1b);text-align:left;font:14px/1.4 var(--font-sans, Inter,system-ui,sans-serif);letter-spacing:-.02em;padding:clamp(14px,3%,24px);box-shadow:0 12px 32px -22px #301e1940;box-sizing:border-box}
.mora *{box-sizing:border-box}
.mora .mwrap{display:grid;grid-template-columns:1fr 1fr;gap:6%;align-items:center}
.mora .mposter{container-type:inline-size;position:relative;isolation:isolate;aspect-ratio:4/5;overflow:hidden;background:#ed542d;color:#231a17;border-radius:var(--radius, 9px)}
.mora .mposter div,.mora .mposter small,.mora .mposter b{position:absolute;left:7%;right:7%}
.mora .mposter div{display:flex;justify-content:space-between;align-items:center;top:5%;font:600 6cqw/1 var(--font-sans, system-ui);letter-spacing:-.07em}
.mora .mposter small,.mora .mposter span{font:500 3cqw/1.2 monospace;letter-spacing:.04em}
.mora .mposter b{top:19%;font:italic 400 31cqw/.74 Georgia,serif;letter-spacing:-.075em;color:#1b1210;background:#ed542d;width:fit-content;padding:0 .04em}
.mora .mposter small{bottom:6%;color:#fff7e3;background:#231a17;padding:4px 8px}
.mora .mposter i{position:absolute;inset:49% -26% -26% 5%;transform:rotate(-30deg);background:repeating-radial-gradient(ellipse at center,#211916 0 1.3%,transparent 1.6% 3.8%);border-radius:50%;z-index:-1}
.mora .mposter i:after{content:"";position:absolute;inset:23%;border-radius:50%;background:#211916}
.mora .mbody{min-width:0}
.mora :is(.mmeta,.mweek,.mdates,.mtimes,.mcount,.mstripe,.mlinks){display:flex;align-items:center;justify-content:space-between;gap:6px}
.mora .mmeta{font-size:13px;color:var(--muted-foreground, #706a62);font-weight:500}
.mora h2{margin:8px 0 18px;color:inherit;text-align:left;font:400 32px/1.1 Georgia,serif;letter-spacing:-.05em}
.mora button{display:flex;align-items:center;justify-content:center;gap:6px;min-width:0;font:520 13px/1.25 var(--font-sans, system-ui);letter-spacing:-.015em;border-radius:var(--radius, 9px);border:1px solid var(--border, #dedbd4);color:var(--foreground, #241e18);cursor:pointer;background:none;padding:0 9px;min-height:39px}
.mora button:disabled{cursor:default;opacity:.46}
.mora button:enabled:hover{border-color:#78584a}
.mora button[aria-pressed=true],.mora .mmain{background:var(--primary, #25211e);border-color:transparent;color:var(--primary-foreground, #fff)}
.mora .mmain{width:100%;min-height:45px;font-size:14px;margin:13px 0 0}
.mora button:focus-visible{outline:2px solid #284ded;outline-offset:2px}
.mora .mdates{gap:3px;margin:18px 0}
.mora .mdates button{flex:1;flex-direction:column;font-size:11px;height:56px;padding:0}
.mora .mdates b{font-size:14px}
.mora .mweek b,.mora .mcount b{font-size:13px;font-weight:550}
.mora .mtimes{margin:12px 0 18px}
.mora .mtimes button{flex:1;padding:0 2px}
.mora p,.mora output{display:block;color:var(--muted-foreground, #6c645b);font-size:13px;text-align:left;margin:14px 0}
.mora .mheld{background:var(--muted, #f2ede2);padding:9px;border-radius:var(--radius, 7px);font-size:12px}
.mora .mlink{border:0;text-decoration:underline;text-underline-offset:3px;min-height:36px;padding:0}
.mora .mlinks{margin-top:7px}
.mora .mpass{border:1px solid var(--border, #e7dfd9);border-radius:var(--radius, 12px);overflow:hidden;background:var(--card, white);perspective:500px}
.mora .mstripe{background:#873f35;color:white;padding:11px 16px}
.mora .mstripe b{font:italic 23px Georgia,serif;letter-spacing:-.05em}
.mora .mrow{font-size:13px;padding:14px}
.mora .mfold{display:grid;grid-template-rows:0fr;transition:grid-template-rows .32s ease}
.mora .mfold>div{overflow:hidden;transform-origin:top;transform:rotateX(-90deg);transition:transform .42s ease;background:var(--card, white);text-align:center}
.mora .mfold[data-open=true]{grid-template-rows:1fr}
.mora .mfold[data-open=true]>div{transform:none;border-top:1px dashed var(--border, #d6c6b6);padding:11px}
.mora .mfold i{display:block;height:34px;background:repeating-linear-gradient(90deg,#141311 0 2px,white 2px 5px,#141311 5px 10px,white 10px 11px,#141311 11px 12px,white 12px 15px);margin-bottom:6px}
@container mora (max-width:550px){
.mora .mwrap{grid-template-columns:minmax(0,1fr);gap:15px}
.mora .mposter{aspect-ratio:2.7}
.mora .mposter div{left:5%;right:5%;font-size:5cqw}
.mora .mposter b{left:4%;top:36%;font-size:15cqw;line-height:.95;letter-spacing:-.055em}
.mora .mposter br{display:none}
.mora .mposter i{inset:18% -10% -65% 44%}
.mora .mposter small{display:none}
.mora h2{font-size:27px}
}
@media(prefers-reduced-motion:reduce){.mora .mfold,.mora .mfold>div{transition:none}}

.mora :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.mora,.mora *,.mora *::before,.mora *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
