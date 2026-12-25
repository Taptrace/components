'use client';
// Roll back the batch and check existing contacts remain.
export type Values = Record<string, string>;
type Option = [string, string, string?, boolean?];
type Block = {
  kind: "pick" | "tabs" | "input" | "range" | "line" | "notice" | "meter";
  key: string;
  label: string;
  value?: string;
  items?: Option[];
  bounds?: number[];
};
export type Page = {
  slug: string;
  name: string;
  task: string;
  action: string;
  blocks: Block[];
  error?: string;
};
export type Scene = { hero: string; caption: string; pages: Page[] };
export type Story = {
  id: string;
  name: string;
  group: string;
  ink: string;
  accent: string;
  icon: string;
  why: string;
  init: Values;
  view: (v: Values) => Scene;
};
function pick(key: string, label: string, ...items: Option[]): Block {
  return { kind: "pick", key, label, items };
}
function tabs(key: string, label: string, ...labels: string[]): Block {
  return { kind: "tabs", key, label, items: labels.map((l) => [l, l]) };
}
function field(key: string, label: string): Block {
  return { kind: "input", key, label };
}
function range(
  key: string,
  label: string,
  min: number,
  max: number,
  step = 1,
): Block {
  return { kind: "range", key, label, bounds: [min, max, step] };
}
function line(label: string, value: string): Block {
  return { kind: "line", key: "", label, value };
}
function note(label: string): Block {
  return { kind: "notice", key: "", label };
}
function meter(label: string, value: number): Block {
  return {
    kind: "meter",
    key: "",
    label,
    value: String(Math.min(100, Math.max(0, value))),
  };
}
function page(
  slug: string,
  name: string,
  task: string,
  action: string,
  blocks: Block[],
  error = "",
): Page {
  return { slug, name, task, action, blocks, error };
}
const cash = (n: number) => "$" + n.toFixed(2);
const clock = (m: number) =>
  [Math.floor(((m + 1440) % 1440) / 60), (m + 1440) % 60]
    .map((v) => String(v).padStart(2, "0"))
    .join(":");


const imports: Story = {
  id: "imports",
  name: "Contact import",
  group: "Productivity",
  ink: "#183c35",
  accent: "#a2eed0",
  icon: "grid",
  why: "Count new and updated records separately and let the operator restore the previous batch.",
  init: {
    email: "Address",
    name: "Person",
    dupe: "Skip",
    bad: "Exclude",
    undo: "Keep",
  },
  view(v) {
    const rows = [
        ["Anya", "anya@example.com"],
        ["Bo", "bo@example.com"],
        ["Bo N", "bo@example.com"],
        ["Mio", "missing"],
      ],
      update = v.dupe === "Update",
      back = v.undo === "Roll back";
    return {
      hero: "4 rows",
      caption: "contacts.csv · sample file",
      pages: [
        page(
          "map",
          "Map CSV columns",
          "Try assigning the same column twice.",
          "Inspect matches",
          [
            tabs("name", "Display name", "Person", "Address"),
            tabs("email", "Email field", "Person", "Address"),
            line("First contact", rows[0][v.email === "Address" ? 1 : 0]),
          ],
          v.email === v.name
            ? "Choose different columns."
            : v.email !== "Address"
              ? "The first email is not an address."
              : "",
        ),
        page(
          "merge",
          "Resolve duplicate email",
          "Decide which record to retain for Bo.",
          "Validate rows",
          [
            line("Row 2", rows[1][0]),
            line("Row 3", rows[2][0]),
            tabs("dupe", "Repeated email", "Skip", "Update"),
            line("Retain", update ? "Bo N" : "Bo"),
          ],
        ),
        page(
          "validate",
          "Inspect invalid rows",
          "Exclude the missing email before importing.",
          "Import two contacts",
          [
            line("Row 4 · Mio", "Missing email"),
            tabs("bad", "Invalid row", "Exclude", "Stop"),
            meter("Valid rows · 3 of 4", 75),
            line("Unique contacts", "2"),
          ],
          v.bad === "Stop"
            ? "Import stopped. Exclude the invalid row to proceed."
            : "",
        ),
        page(
          "undo",
          "Reverse an import",
          "Roll back the batch and check existing contacts remain.",
          "Apply decision",
          [
            tabs("undo", "Batch 182", "Keep", "Roll back"),
            line("Contacts before", "24"),
            line("Added", back ? "0" : "2"),
            line("Directory", back ? "24" : "26"),
            note(
              back
                ? "Anya and " + (update ? "Bo N" : "Bo") + " will be removed."
                : "Mio was excluded.",
            ),
          ],
        ),
      ],
    };
  },
};

import { useState, useRef } from "react";

export type Props = {
  story: Story;
  start?: number;
  onFinish?: (values: Values) => Promise<void>;
};
export function useJourney({ story, start = 0, onFinish }: Props) {
  const [v, change] = useState(story.init),
    [index, go] = useState(start),
    [busy, wait] = useState(false),
    [failed, setFail] = useState(false);
  const guard = useRef(false);
  const scene = story.view(v),
    done = index === 4,
    step = scene.pages[Math.min(index, 3)];
  const set = (key: string, value: string) => {
    if (guard.current) return;
    setFail(false);
    change((prev) => ({ ...prev, [key]: value }));
  };
  const back = () => {
    if (!guard.current) {
      setFail(false);
      go((i) => Math.max(0, i - 1));
    }
  };
  const blocking = scene.pages.slice(0, index + 1).find((s) => s.error)?.error;
  const move = async () => {
    if (guard.current) return;
    if (done) {
      change(story.init);
      go(0);
      return;
    }
    if (blocking) return;
    if (index < 3) {
      go(index + 1);
      return;
    }
    guard.current = true;
    wait(true);
    setFail(false);
    try {
      await onFinish?.({ ...v });
      go(4);
    } catch {
      setFail(true);
    } finally {
      guard.current = false;
      wait(false);
    }
  };
  const label = busy
    ? "Saving…"
    : done
      ? "Start again"
      : failed
        ? "Retry"
        : step.action;
  return {
    story,
    v,
    index,
    step,
    done,
    busy,
    set,
    move,
    back,
    label,
    scene,
    blocking,
    problem: failed ? "Couldn’t save. Your choices are still here." : blocking,
  };
}
export function readable(key: string, val: string) {
  return key === "bed"
    ? [Math.floor((+val % 1440) / 60), +val % 60]
        .map((n) => String(n).padStart(2, "0"))
        .join(":")
    : val;
}


import { useEffect, useRef as refOf, type CSSProperties } from "react";
import {
  Package,
  Grid2X2,
  ChartColumn,
  Ticket,
  ShoppingBag,
  Layers,
  Route,
  CalendarDays,
  Sunrise,
  AudioLines,
  Moon,
  Check,
  ArrowLeft,
  Minus,
  Plus,
} from "lucide-react";

const art = {
  box: Package,
  grid: Grid2X2,
  bars: ChartColumn,
  ticket: Ticket,
  bag: ShoppingBag,
  sheets: Layers,
  route: Route,
  calendar: CalendarDays,
  sun: Sunrise,
  wave: AudioLines,
  moon: Moon,
};
function Journey(props: Props) {
  const j = useJourney(props),
    { scene, story, step, done, set, v } = j;
  const head = refOf<HTMLHeadingElement>(null),
    prev = refOf(j.index);
  useEffect(() => {
    if (prev.current !== j.index) head.current?.focus({ preventScroll: true });
    prev.current = j.index;
  }, [j.index]);
  const Icon = done ? Check : art[story.icon as keyof typeof art];
  return (
    <section
      className="tj26"
      aria-label={story.name}
      style={{ "--tj": story.ink, "--lit": story.accent } as CSSProperties}
    >
      <style>{`
.tj26{container-type:inline-size;box-sizing:border-box;width:100%;max-width:830px;margin:auto;background:var(--card,#fff);color:var(--card-foreground,#172021);font:inherit;text-align:left;border-radius:calc(var(--radius,14px) + 8px);box-shadow:0 14px 42px #14212f12;border:1px solid var(--border,#dce2e2);overflow:hidden;overflow-wrap:anywhere}
.tj26 *{box-sizing:border-box}.tj26 .tjGrid{display:grid;grid-template-columns:minmax(0,1fr)}
.tj26 .tjHero{background:var(--tj);color:#fff;position:relative;isolation:isolate;display:grid;gap:6px;padding:clamp(16px,5cqw,30px);overflow:hidden;align-content:center}
.tj26 .tjHero:before{content:"";position:absolute;z-index:-1;width:280px;height:280px;right:-126px;bottom:-135px;border-radius:50%;background:repeating-radial-gradient(circle at 55% 52%,transparent 0 9px,color-mix(in srgb,var(--lit) 26%,transparent) 10px 11px)}
.tj26 .tjName{display:flex;align-items:center;gap:8px;color:var(--lit);font-size:13px;font-weight:600}
.tj26 .tjHero strong{font-size:clamp(27px,7cqw,38px);font-weight:550;line-height:1.15;letter-spacing:-.04em;text-align:left;color:white}
.tj26 .tjHero span{font-size:13px;line-height:1.4;color:#fff}
.tj26 .tjBody{padding:clamp(15px,4.6cqw,28px);display:grid;gap:15px;align-content:start;min-width:0}
.tj26 .tjTrack,.tj26 .tjRow,.tj26 .tjTabs,.tj26 .tjFoot{display:flex;gap:7px;align-items:center}
.tj26 .tjTrack i{height:4px;flex:1;background:var(--muted,#e8edee);border-radius:6px}.tj26 .tjTrack i.on{background:var(--primary,currentColor)}
.tj26 .tjBody h3{font-size:clamp(19px,4.7cqw,24px);line-height:1.16;margin:0;font-weight:620;letter-spacing:-.035em;text-align:left}
.tj26 .tjRow{justify-content:space-between;flex-wrap:wrap;font-size:14px;line-height:1.5;font-variant-numeric:tabular-nums}
.tj26 .tjField{display:grid;gap:7px;min-width:0;font-size:14px;text-align:left}
.tj26 .tjTabs{flex-wrap:wrap;padding:4px;background:var(--muted,#f0f3f4);border-radius:calc(var(--radius,10px) + 3px);gap:3px}
.tj26 button,.tj26 input{min-width:0;display:flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:10px 12px;border-radius:var(--radius,10px);border:1px solid var(--border,#dbe1e3);font:inherit;font-size:14px;line-height:1.3;color:inherit;background:transparent}
.tj26 button{cursor:pointer;font-weight:550}.tj26 input{width:100%;font-size:16px}
.tj26 .tjTabs button{border:0;flex:1 0 auto;padding:8px;max-width:100%}.tj26 button[aria-pressed=true]{background:var(--background,#fff);color:var(--foreground,#192529);box-shadow:0 1px 4px #0b18251c,inset 0 0 0 1px currentColor}
.tj26 button.tjChoice{justify-content:space-between;text-align:left}.tj26 .tjChoice span{display:grid;gap:3px}
.tj26 .tjChoice em{font:inherit;font-size:13px;opacity:.83}
.tj26 .tjHint{background:var(--muted,#f2f5f6);color:var(--muted-foreground,#465763);padding:12px;font-size:14px;border-radius:var(--radius,10px);line-height:1.45}
.tj26 .tjFoot button:last-child{background:var(--primary,var(--tj));color:var(--primary-foreground,#fff);flex:1;border-color:transparent}
.tj26 button:disabled{opacity:.5;cursor:default}.tj26 button:focus-visible,.tj26 input:focus-visible{outline:2px solid var(--ring,currentColor);outline-offset:2px}
.tj26 progress{width:100%;height:10px;accent-color:var(--primary,#168673)}
.tj26 .tjAlert{font-size:14px;border-inline-start:3px solid var(--destructive,#b95543);padding-left:10px}
@container(min-width:575px){.tj26 .tjGrid{grid-template-columns:minmax(0,2fr) minmax(0,3fr)}.tj26 .tjHero{align-content:start;gap:12px}.tj26 .tjHero:before{bottom:-108px;right:-62px;width:320px;height:320px}}
@media(prefers-reduced-motion:no-preference){.tj26 .tjBody{animation:tjEntry .24s ease-out}.tj26 button:active{transform:scale(.98)}@keyframes tjEntry{from{opacity:.2;transform:translateY(5px)}}}
`}</style>
      <div className="tjGrid">
        <div className="tjHero">
          <div className="tjName">
            <Icon size={22} />
            {story.name}
          </div>
          <strong aria-live="polite">{scene.hero}</strong>
          <span>{scene.caption}</span>
        </div>
        <div className="tjBody" key={j.index}>
          <div
            className="tjTrack"
            role="img"
            aria-label={done ? "Complete" : "Step " + (j.index + 1) + " of 4"}
          >
            {scene.pages.map((p, i) => (
              <i key={p.slug} className={i <= j.index ? "on" : ""} />
            ))}
          </div>
          <h3 tabIndex={-1} ref={head}>
            {done
              ? props.onFinish
                ? "Saved"
                : "Practice complete"
              : step.name}
          </h3>
          {done ? (
            <div className="tjHint">
              {props.onFinish
                ? "Changes confirmed."
                : "Sample data only. No external changes made."}
            </div>
          ) : (
            step.blocks.map(
              ({ kind, key, label, value, items, bounds }, idx) => {
                const k = key || idx;
                if (kind === "line")
                  return (
                    <div key={k} className="tjRow">
                      {label}
                      <b>{value}</b>
                    </div>
                  );
                if (kind === "notice")
                  return (
                    <div key={k} className="tjHint">
                      {label}
                    </div>
                  );
                if (kind === "meter")
                  return (
                    <label key={k} className="tjField">
                      {label}
                      <progress value={+value!} max={100} />
                    </label>
                  );
                if (kind === "input")
                  return (
                    <label key={k} className="tjField">
                      {label}
                      <input
                        disabled={j.busy}
                        maxLength={64}
                        value={v[key]}
                        onChange={(e) => set(key, e.target.value)}
                      />
                    </label>
                  );
                return (
                  <div
                    key={k}
                    role="group"
                    aria-label={label}
                    className="tjField"
                  >
                    {label}
                    {bounds ? (
                      <div className="tjRow">
                        {[-1, 0, 1].map((d) =>
                          d === 0 ? (
                            <b aria-live="polite" key={0}>
                              {readable(key, v[key])}
                            </b>
                          ) : (
                            <button type="button"
                              key={d}
                              disabled={
                                j.busy ||
                                (d < 0
                                  ? +v[key] <= bounds[0]
                                  : +v[key] >= bounds[1])
                              }
                              aria-label={
                                (d < 0 ? "Decrease " : "Increase ") + label
                              }
                              onClick={() =>
                                set(key, String(+v[key] + d * bounds[2]))
                              }
                            >
                              {d < 0 ? <Minus size={17} /> : <Plus size={17} />}
                            </button>
                          ),
                        )}
                      </div>
                    ) : (
                      <div className={kind === "tabs" ? "tjTabs" : "tjField"}>
                        {items?.map(([id, title, detail, disabled]) => (
                          <button type="button"
                            key={id}
                            className={kind === "pick" ? "tjChoice" : ""}
                            disabled={disabled || j.busy}
                            aria-pressed={v[key] === id}
                            onClick={() => set(key, id)}
                          >
                            <span>
                              {title}
                              {detail && <em>{detail}</em>}
                            </span>
                            {kind === "pick" && v[key] === id && (
                              <Check size={17} />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              },
            )
          )}
          {j.problem && (
            <div role="alert" className="tjAlert">
              {j.problem}
            </div>
          )}
          <div className="tjFoot">
            {!done && j.index > 0 && (
              <button type="button" aria-label="Back" disabled={j.busy} onClick={j.back}>
                <ArrowLeft size={18} />
              </button>
            )}
            <button type="button" disabled={!!j.blocking || j.busy} onClick={j.move}>
              {j.label}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Screen({start = 3,onFinish}: Omit<Props,'story'> = {}) {return <Journey story={imports} start={start} onFinish={onFinish}/>;}