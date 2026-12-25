"use client";
import { useRef, useState, useEffect } from "react";
import {
  Users,
  Check,
  ArrowLeft,
  CalendarDays,
  LockKeyhole,
} from "lucide-react";
type Person = {
  id: string;
  name: string;
  activity: string;
  owner?: boolean;
  projects: number;
};
const team: Person[] = [
  { id: "1", name: "Nia Stone", activity: "Owner", owner: true, projects: 5 },
  { id: "2", name: "Leo Park", activity: "Active today", projects: 3 },
  { id: "3", name: "Mara Jin", activity: "Away 42 days", projects: 2 },
  { id: "4", name: "Sam Diaz", activity: "Away 30 days", projects: 1 },
];
type Change = {
  members: string[];
  recipient: string;
  when: "now" | "renewal";
  monthlyCents: number;
  creditCents: number;
};
type Props = {
  start?: number;
  people?: Person[];
  seatCents?: number;
  renewal?: string;
  remainingDays?: number;
  cycleDays?: number;
  onConfirm?: (request: Change) => Promise<void>;
};
export default function SeatAudit({
  start = 0,
  people = team,
  seatCents = 1800,
  renewal = "1 June",
  remainingDays = 10,
  cycleDays = 30,
  onConfirm,
}: Props) {
  const [step, go] = useState(start),
    [ids, set] = useState<string[]>(
      start
        ? people
            .filter((m) => !m.owner)
            .slice(-1)
            .map((m) => m.id)
        : [],
    ),
    [recipient, assign] = useState(
      start > 1 ? people.find((m) => m.owner)?.id || "" : "",
    ),
    [now, time] = useState(true),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  const guard = useRef(false),
    head = useRef<HTMLHeadingElement>(null),
    previousStep = useRef(step);
  useEffect(() => {
    if (previousStep.current !== step) head.current?.focus();
    previousStep.current = step;
  }, [step]);
  const keep = people.filter((m) => !ids.includes(m.id)),
    leaving = people.filter((m) => ids.includes(m.id)),
    count = leaving.reduce((n, m) => n + m.projects, 0),
    next = keep.length * seatCents,
    price = (n: number) =>
      new Intl.NumberFormat("en-US", {
        currency: "USD",
        style: "currency",
      }).format(n / 100),
    credit = now
      ? Math.round((ids.length * seatCents * remainingDays) / cycleDays)
      : 0,
    who = keep.find((m) => m.id === recipient);
  const ok = ids.length > 0 && keep.length > 0 && (step === 0 || !!who);
  async function advance() {
    if (!ok || guard.current) return;
    fail(false);
    if (step < 2) {
      go(step + 1);
      return;
    }
    guard.current = true;
    wait(true);
    try {
      await onConfirm?.({
        members: ids,
        recipient,
        when: now ? "now" : "renewal",
        monthlyCents: next,
        creditCents: credit,
      });
      go(3);
    } catch {
      fail(true);
    } finally {
      guard.current = false;
      wait(false);
    }
  }
  return (
    <section className="saTeam" aria-label="Team billing">
      <style>{`
 .saTeam{container-type:inline-size;color:var(--card-foreground,#191b21);background:var(--card,#fff);border:1px solid var(--border,#dddfe4);border-radius:calc(var(--radius,12px) + 8px);width:100%;max-width:790px;margin:auto;overflow:hidden;text-align:left;overflow-wrap:anywhere}
 .saTeam *{box-sizing:border-box}.saTeam .saGrid{display:grid}
 .saTeam .saHead,.saTeam .saBody{padding:clamp(16px,5cqw,30px);display:grid;align-content:start;gap:14px}
 .saTeam .saHead{background:linear-gradient(120deg,#222149,#363268);color:white;position:relative;overflow:hidden;isolation:isolate}
 .saTeam .saHead:after{content:"";position:absolute;right:-60px;bottom:-65px;width:215px;height:215px;border-radius:50%;background:repeating-radial-gradient(circle at 68% 38%,#aba6ff88 0 2px,transparent 3px 9px);z-index:-1}
 .saTeam .saHead div{display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600}
 .saTeam .saHead strong{text-align:left;font-weight:550;font-size:32px;line-height:1.1;letter-spacing:-.04em}
 .saTeam .saHeading{font:inherit;font-size:21px;font-weight:630;text-align:left;margin:0;line-height:1.2;letter-spacing:-.03em}
 .saTeam .saText{margin:0;color:var(--muted-foreground,#555963);text-align:left;font-size:14px;line-height:1.5}
 .saTeam .saRow,.saTeam .saChoice{display:flex;align-items:center;gap:10px;font-size:14px;justify-content:space-between;min-width:0}
 .saTeam .saChoice{cursor:pointer;padding:10px 0;min-height:48px;border-bottom:1px solid var(--border,#e3e3e6);text-align:left}
 .saTeam .saChoice span{flex:1}.saTeam .saChoice small{display:block;font-size:12px;color:var(--muted-foreground,#575967)}
 .saTeam input{accent-color:var(--primary,#2538cd);width:18px;height:18px;margin:0}
 .saTeam .saFace{display:grid;place-items:center;border-radius:50%;width:34px;height:34px;font-size:12px;color:#19234b;background:#e6ecff}.saTeam label:nth-child(even) .saFace{background:#ffe4c9}
 .saTeam button{font:inherit;font-size:14px;font-weight:550;cursor:pointer;border-radius:var(--radius,12px);border:1px solid var(--border,#ddd);background:transparent;color:inherit;min-height:46px;padding:10px 13px;display:flex;align-items:center;justify-content:center}
 .saTeam button.saNext{flex:1;background:var(--primary,#191b21);color:var(--primary-foreground,#fff);border-color:transparent}
 .saTeam button:disabled{opacity:.52;cursor:default}
 @container(min-width:580px){.saTeam .saGrid{grid-template-columns:2fr 3fr}.saTeam .saHead:after{width:300px;height:300px}}
 @media(prefers-reduced-motion:no-preference){.saTeam .saBody{animation:saRise .25s ease-out}@keyframes saRise{from{opacity:.3;transform:translateY(6px)}}}
 `}</style>
      <div className="saGrid">
        <div className="saHead">
          <div>
            <Users size={18} />
            Studio workspace
          </div>
          <strong aria-live="polite">
            {keep.length} paid seat{keep.length !== 1 ? "s" : ""}
          </strong>
          <div>{price(next)} / month</div>
        </div>
        <div className="saBody" key={step}>
          <h3 className="saHeading" ref={head} tabIndex={-1}>
            {
              [
                "Review inactive seats",
                "Transfer projects",
                "When should access change?",
                now ? "Seats updated" : "Change scheduled",
              ][step]
            }
          </h3>
          {step === 0 && (
            <p className="saText">
              Select members to move to viewer access. The owner keeps their
              seat.
            </p>
          )}
          {step === 1 && (
            <p className="saText">
              Choose who takes over {count} projects from{" "}
              {leaving.map((m) => m.name).join(", ")}.
            </p>
          )}
          {step < 2 && (
            <div
              role="group"
              aria-label={step ? "New project lead" : "Move to viewer"}
            >
              {(step ? keep : people).map((m) => (
                <label key={m.id} className="saChoice">
                  <b className="saFace">
                    {m.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </b>
                  <span>
                    {m.name}
                    <small>{m.activity}</small>
                  </span>
                  {!step && m.owner ? (
                    <LockKeyhole size={16} aria-label="Owner protected" />
                  ) : (
                    <input
                      type={step ? "radio" : "checkbox"}
                      checked={step ? recipient === m.id : ids.includes(m.id)}
                      onChange={() => {
                        if (step) assign(m.id);
                        else {
                          if (recipient === m.id) assign("");
                          set(
                            ids.includes(m.id)
                              ? ids.filter((id) => id !== m.id)
                              : [...ids, m.id],
                          );
                        }
                      }}
                    />
                  )}
                </label>
              ))}
            </div>
          )}
          {step === 2 && (
            <div role="group" aria-label="Effective date">
              {[true, false].map((v) => (
                <label className="saChoice" key={String(v)}>
                  <CalendarDays size={17} />
                  <span>
                    {v ? "Today" : renewal}
                    <small>
                      {v
                        ? remainingDays + " of " + cycleDays + " days credited"
                        : "Keep access until renewal"}
                    </small>
                  </span>
                  <input
                    type="radio"
                    checked={now === v}
                    disabled={busy}
                    onChange={() => time(v)}
                  />
                </label>
              ))}
            </div>
          )}
          {step >= 2 && (
            <>
              <p className="saText">
                {leaving.map((m) => m.name).join(", ")} · Viewer from{" "}
                {now ? "today" : renewal}. {who?.name} takes over {count}{" "}
                project{count === 1 ? "" : "s"}.
              </p>
              <div className="saRow">
                Credit on next bill<b>{price(credit)}</b>
              </div>
              <div className="saRow">
                Due {renewal}
                <b>{price(Math.max(0, next - credit))}</b>
              </div>
              {credit > next && (
                <div className="saRow">
                  Credit carried forward<b>{price(credit - next)}</b>
                </div>
              )}
            </>
          )}
          {error && (
            <p role="alert">
              Couldn’t confirm the change. Check your workspace and retry.
            </p>
          )}
          {step < 3 ? (
            <div className="saRow">
              {step > 0 && (
                <button
                  aria-label="Back"
                  disabled={busy}
                  onClick={() => {
                    fail(false);
                    go(step - 1);
                  }}
                >
                  <ArrowLeft size={17} />
                </button>
              )}
              <button
                className="saNext"
                disabled={!ok || busy}
                onClick={advance}
              >
                {busy
                  ? "Saving…"
                  : [
                      "Choose project lead",
                      "Review bill",
                      now ? "Confirm changes" : "Schedule changes",
                    ][step]}
              </button>
            </div>
          ) : (
            <div className="saRow" role="status">
              <Check size={18} />
              Monthly saving {price(seatCents * ids.length)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
