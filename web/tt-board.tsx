"use client";
import { useState, useRef } from "react";
import { CheckCircle2, CircleDashed, CircleDot, Undo2 } from "lucide-react";

type Stage = 0 | 1 | 2;
type Task = {
  id: string;
  title: string;
  stage: Stage;
  owner: string;
  category: string;
};
const sample: Task[] = [
  {
    id: "LA-21",
    title: "Test sign-in",
    stage: 0,
    owner: "Sam Lee",
    category: "QA",
  },
  {
    id: "LA-20",
    title: "Write brief",
    stage: 1,
    owner: "Jo Cruz",
    category: "Editorial",
  },
  {
    id: "LA-22",
    title: "Add captions",
    stage: 0,
    owner: "Jo Cruz",
    category: "Editorial",
  },
  {
    id: "LA-19",
    title: "Check fees",
    stage: 2,
    owner: "Ana Holt",
    category: "Billing",
  },
  {
    id: "LA-25",
    title: "Cut launch film",
    stage: 1,
    owner: "Sam Lee",
    category: "Video",
  },
];
const stages = ["To do", "Doing", "Done"] as const;
const icons = [CircleDashed, CircleDot, CheckCircle2];
export default function Board({
  initialTasks = sample,
  title = "Launch week",
  onMove,
}: {
  initialTasks?: Task[];
  title?: string;
  onMove?: (id: string, to: Stage, from: Stage) => Promise<void>;
}) {
  const [items, setItems] = useState(initialTasks),
    [selected, select] = useState(initialTasks[0]?.id),
    [last, history] = useState<Task | null>(null),
    [busy, save] = useState(false),
    [message, say] = useState(""),
    [error, fail] = useState(false);
  const current = items.find((t) => t.id === selected);
  const finished = items.filter((t) => t.stage === 2).length;
  const tray = useRef<HTMLDivElement>(null);
  async function move(t: Task, to: Stage, undo = false) {
    if (busy || t.stage === to) return;
    save(true);
    fail(false);
    say("Saving…");
    try {
      await onMove?.(t.id, to, t.stage);
      setItems((list) =>
        list.map((v) => (v.id === t.id ? { ...v, stage: to } : v)),
      );
      history(undo ? null : t);
      select(t.id);
      say(t.title + " moved to " + stages[to] + ".");
    } catch {
      fail(true);
      say("Couldn’t move " + t.title + ". Try again.");
    } finally {
      save(false);
      tray.current?.focus({ preventScroll: true });
    }
  }
  return (
    <div className="ttlanes">
      <style>{`
        .ttlanes {
          container-type: inline-size;
          background: var(--card, #fafaf9);
          color: var(--card-foreground, #21211f);
          border: 1px solid var(--border, #e7e6e3);
          border-radius: var(--radius, 18px);
          width: 100%;
          font:
            13px/1.4 var(--font-sans, system-ui,
            sans-serif);
          overflow: hidden;
        }
        .ttlanes * {
          box-sizing: border-box;
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .ttlanes :is(.headrow, .meter, .line, .tray, .owner, .column, .band) {
          display: flex;
          gap: 8px;
          align-items: center;
        }
        .ttlanes .headrow,
        .ttlanes .tray {
          background: var(--card, white);
          padding: 18px 20px;
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .ttlanes .headrow {
          border-bottom: 1px solid var(--border, #ecebe8);
        }
        .ttlanes .headrow strong {
          font-size: 20px;
          letter-spacing: -0.8px;
        }
        .ttlanes .meter {
          font-variant-numeric: tabular-nums;
          color: var(--muted-foreground, #595b60);
          font-size: 12px;
        }
        .ttlanes progress {
          accent-color: #257459;
          width: 80px;
          height: 9px;
        }
        .ttlanes .lanes {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 14px;
          padding: 18px;
        }
        .ttlanes .column {
          align-items: stretch;
          flex-direction: column;
        }
        .ttlanes .band {
          font-weight: 600;
          padding: 2px 4px 5px;
        }
        .ttlanes .band span {
          color: var(--muted-foreground, #767676);
          font-weight: 400;
        }
        .ttlanes button {
          font: inherit;
          color: inherit;
          background: var(--card, white);
          cursor: pointer;
          border-radius: var(--radius, 11px);
          border: 1px solid var(--border, #e4e3e0);
          box-shadow: 0 2px 3px #19181108;
          transition: box-shadow 0.2s;
        }
        .ttlanes button:hover {
          box-shadow: 0 3px 10px #24202b15;
        }
        .ttlanes button:focus-visible {
          outline: 3px solid #4163fa;
          outline-offset: 2px;
        }
        .ttlanes button:disabled {
          cursor: wait;
          opacity: 0.7;
        }
        .ttlanes .job {
          text-align: left;
          display: block;
          width: 100%;
          padding: 13px;
        }
        .ttlanes .job[aria-pressed="true"] {
          border-color: #1d5eb8;
          box-shadow: 0 0 0 2px #1b6ee122;
        }
        .ttlanes .line {
          justify-content: space-between;
          color: var(--muted-foreground, #656669);
          font-size: 11px;
        }
        .ttlanes .line span {
          background: var(--muted, #f3f2ee);
          padding: 3px 7px;
          border-radius: 6px;
          color: var(--muted-foreground, #514f48);
        }
        .ttlanes .job strong {
          display: block;
          margin: 9px 0 16px;
          font-size: 14px;
          letter-spacing: -0.25px;
        }
        .ttlanes .owner {
          font-size: 12px;
          color: var(--muted-foreground, #5e6063);
        }
        .ttlanes .owner span {
          color:#20222c;
          border-radius: 50%;
          display: grid;
          place-items: center;
          width: 24px;
          height: 24px;
          font-size: 10px;
          font-weight: 600;
        }
        .ttlanes .tray {
          border-top: 1px solid var(--border, #ecebe8);
          outline: none;
        }
        .ttlanes .tray div {
          margin-right: auto;
        }
        .ttlanes .tray button {
          padding: 9px 12px;
          font-size: 12px;
          font-weight: 550;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
        }
        .ttlanes .tray button:last-child {
          background: var(--primary, #242427);
          color: var(--primary-foreground, white);
          border-color: #242427;
        }
        .ttlanes small {
          display: block;
          color: var(--muted-foreground, #606166);
          margin-top: 3px;
          font-size: 12px;
        }
        @container (max-width:570px) {
          .ttlanes .lanes {
            grid-template-columns: 1fr;
            padding: 14px;
          }
          .ttlanes .job {
            padding: 10px;
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 5px;
            align-items: center;
          }
          .ttlanes .line {
            grid-column: 1/-1;
          }
          .ttlanes .job strong {
            margin: 0;
          }
          .ttlanes .owner {
            font-size: 0;
            gap: 0;
          }
          .ttlanes .tray div {
            width: 100%;
          }
          .ttlanes .tray button {
            flex: auto;
          }
          .ttlanes .headrow,
          .ttlanes .tray {
            padding: 14px;
          }
        }

.ttlanes :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttlanes,.ttlanes *,.ttlanes *::before,.ttlanes *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="headrow">
        <strong>{title}</strong>
        <div className="meter">
          <progress
            value={finished}
            max={items.length || 1}
            aria-label="Completed tasks"
          />
          {finished} of {items.length} done
        </div>
      </div>
      <div className="lanes">
        {stages.map((stage, i) => {
          const Icon = icons[i],
            tasks = items.filter((t) => t.stage === i);
          return (
            <div className="column" key={stage}>
              <div className="band">
                <Icon size={16} color={["#777772", "#1c62c7", "#257459"][i]} />
                {stage}
                <span>{tasks.length}</span>
              </div>
              {tasks.map((t) => (
                <button
                  type="button"
                  disabled={busy}
                  className="job"
                  key={t.id}
                  aria-pressed={selected === t.id}
                  onClick={() => {
                    select(t.id);
                    say("");
                    fail(false);
                    tray.current?.scrollIntoView({ block: "nearest" });
                  }}
                >
                  <div className="line">
                    {t.id}
                    <span>{t.category}</span>
                  </div>
                  <strong>{t.title}</strong>
                  <div className="owner">
                    <span
                      aria-hidden
                      style={{
                        background: ["#dceae1", "#ffe1c8", "#d6e3f5"][
                          t.owner.length % 3
                        ],
                      }}
                    >
                      {t.owner
                        .split(" ")
                        .map((v) => v[0])
                        .slice(0, 2)
                        .join("")}
                    </span>
                    {t.owner}
                  </div>
                </button>
              ))}
            </div>
          );
        })}
      </div>
      <div className="tray" ref={tray} tabIndex={-1}>
        <div>
          <b>{current?.title || "No tasks yet"}</b>
          <small role="status" style={{ color: error ? "#b32125" : undefined }}>
            {message || (current ? "Choose where to move this task." : "")}
          </small>
        </div>
        {last && (
          <button
            type="button"
            disabled={busy}
            onClick={() =>
              move(
                items.find((v) => v.id === last.id)!,
                last.stage,
                true,
              )
            }
          >
            <Undo2 size={14} />
            Undo
          </button>
        )}
        {current &&
          stages.map(
            (s, i) =>
              i !== current.stage && (
                <button
                  type="button"
                  disabled={busy}
                  key={s}
                  onClick={() => move(current, i as Stage)}
                >
                  Move to {s}
                </button>
              ),
          )}
      </div>
    </div>
  );
}
