"use client";
import { useState } from "react";
import { Check, Plus, ListChecks } from "lucide-react";
export type Task = { id: string; name: string; done: boolean };
const sample: Task[] = [
  { id: "a", name: "Review checkout", done: false },
  { id: "b", name: "Test the mobile layout", done: true },
  { id: "c", name: "Check receipt emails", done: false },
  { id: "d", name: "Verify payment totals", done: true },
];
export default function Tasks({
  initialTasks = sample,
  title = "Launch checklist",
  onChange,
}: {
  initialTasks?: Task[];
  title?: string;
  onChange?: (tasks: Task[]) => void;
} = {}) {
  const [tasks, setTasks] = useState(initialTasks),
    [draft, setDraft] = useState(""),
    [hide, setHide] = useState(false);
  const done = tasks.filter((t) => t.done).length,
    percent = tasks.length ? Math.round((done * 100) / tasks.length) : 0;
  function change(next: Task[]) {
    setTasks(next);
    onChange?.(next);
  }
  return (
    <div role="region" className="ttday" aria-label={title}>
      <style>{`
.ttday {
  width: min(100%, 760px);
  font: 14px/1.5 var(--font-sans, system-ui);
  container-type: inline-size;
  color: var(--card-foreground, #142924);
  text-align: left;
  background: var(--card, white);
  box-shadow: 0 12px 32px #193e2910;
  border: 1px solid var(--border, #dfe7e3);
  border-radius: var(--radius, 20px);
  overflow: hidden;
}
.ttday * {
  box-sizing: border-box;
  min-width: 0;
  overflow-wrap: anywhere;
}
.ttday .ttday-daygrid {
  display: grid;
  grid-template-columns: 36% 1fr;
}
.ttday .ttday-summary {
  background:
    radial-gradient(ellipse at bottom left, #286253, transparent 76%), #112e29;
  color: white;
  padding: 26px;
  display: flex;
  flex-direction: column;
  gap: 22px;
}
.ttday .ttday-summary b {
  display: flex;
  align-items: center;
  gap: 7px;
  font-weight: 550;
}
.ttday .ttday-meter {
  width: 140px;
  position: relative;
  display: grid;
  place-items: center;
  align-self: center;
  margin: auto;
  aspect-ratio: 1;
}
.ttday .ttday-meter svg {
  position: absolute;
  inset: 0;
  width: 100%;
}
.ttday .ttday-meter strong {
  font-size: 31px;
  letter-spacing: -1.5px;
  font-weight: 530;
}
.ttday .ttday-summary small {
  font-size: 13px;
  text-align: center;
  color: #dcf4df;
}
.ttday .ttday-panel {
  padding: 25px;
}
.ttday h3 {
  text-align: left;
  font: 650 23px/1.2 var(--font-sans, system-ui);
  letter-spacing: -0.9px;
  margin: 0 0 15px;
}
.ttday button {
  font: inherit;
  cursor: pointer;
  border: none;
  color: var(--muted-foreground, #2e6355);
  background: none;
  padding: 0;
}
.ttday label {
  border-bottom: 1px solid var(--border, #ecf0ee);
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  padding: 14px 0;
  position: relative;
}
.ttday label input {
  position: absolute;
  opacity: 0;
  width: 20px;
  height: 20px;
}
.ttday label i {
  height: 20px;
  width: 20px;
  flex: none;
  display: grid;
  place-items: center;
  border: 1.5px solid #9dafa7;
  color: transparent;
  border-radius: 50%;
}
.ttday label:hover i {
  border-color: #1a6552;
}
.ttday label input:focus-visible + i {
  outline: 2px solid #1966d3;
  outline-offset: 3px;
}
.ttday label input:checked + i {
  color: white;
  background: #257760;
  border-color: #257760;
}
.ttday label input:checked ~ span {
  color: var(--muted-foreground, #64726e);
  text-decoration: line-through;
}
.ttday form {
  display: flex;
  gap: 7px;
  margin: 18px 0 8px;
}
.ttday form input {
  width: 100%;
  border: 1px solid var(--border, #d5ddd8);
  border-radius: var(--radius, 9px);
  padding: 10px;
  font: inherit;
  background: var(--card, white);
  color: inherit;
}
.ttday form button {
  background: var(--primary, #173e35);
  color: var(--primary-foreground, white);
  padding: 10px 13px;
  border-radius: var(--radius, 9px);
  display: flex;
  align-items: center;
  gap: 4px;
  flex: none;
  font-size: 13px;
}
.ttday button:disabled {
  cursor: default;
  background: var(--muted, #e8efeb);
  color: var(--muted-foreground, #52665c);
}
.ttday .ttday-filter {
  min-height: 38px;
  font-size: 13px;
  font-weight: 550;
}
.ttday .ttday-filter:hover {
  text-decoration: underline;
}
@media (prefers-reduced-motion: no-preference) {
  .ttday circle {
    transition: stroke-dashoffset 0.5s ease;
  }
  .ttday label i {
    transition: background 0.2s;
  }
}
@container (max-width:560px) {
  .ttday .ttday-daygrid {
    display: block;
  }
  .ttday .ttday-summary {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 4px;
    padding: 15px 20px;
    align-items: center;
  }
  .ttday .ttday-summary small {
    text-align: left;
  }
  .ttday .ttday-meter {
    grid-column: 2;
    grid-row: 1/3;
    width: 70px;
  }
  .ttday .ttday-meter strong {
    font-size: 17px;
    letter-spacing: -0.7px;
  }
  .ttday .ttday-panel {
    padding: 20px 17px 12px;
  }
  .ttday h3 {
    font-size: 20px;
    margin-bottom: 6px;
  }
  .ttday form button svg {
    display: none;
  }
}

.ttday :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttday,.ttday *,.ttday *::before,.ttday *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttday-daygrid">
        <div className="ttday-summary">
          <b>
            <ListChecks size={20} />
            Daybook
          </b>
          <div className="ttday-meter" aria-hidden="true">
            <svg viewBox="0 0 100 100" fill="none" strokeWidth="7">
              <circle cx="50" cy="50" r="44" stroke="#ffffff26" />
              <circle
                cx="50"
                cy="50"
                r="44"
                stroke="#c2f59c"
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                pathLength="100"
                strokeDasharray="100"
                style={{
                  strokeDashoffset: 100 - percent,
                  opacity: percent ? 1 : 0,
                }}
              />
            </svg>
            <strong>{percent}%</strong>
          </div>
          <small role="status">
            {done} of {tasks.length} done
          </small>
        </div>
        <div className="ttday-panel">
          <h3>{title}</h3>
          {tasks.map((t) =>
            hide && t.done ? null : (
              <label key={t.id}>
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() =>
                    change(
                      tasks.map((x) =>
                        x.id === t.id ? { ...x, done: !x.done } : x,
                      ),
                    )
                  }
                />
                <i>
                  <Check size={13} strokeWidth={3} />
                </i>
                <span>{t.name}</span>
              </label>
            ),
          )}
          {hide && done === tasks.length && tasks.length > 0 && (
            <p>All tasks complete.</p>
          )}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!draft.trim()) return;
              change([
                ...tasks,
                { id: crypto.randomUUID(), name: draft.trim(), done: false },
              ]);
              setDraft("");
            }}
          >
            <input
              aria-label="Task"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              maxLength={100}
              placeholder="New task"
            />
            <button disabled={!draft.trim()}>
              <Plus size={15} />
              Add task
            </button>
          </form>
          <button
            className="ttday-filter"
            type="button"
            aria-pressed={hide}
            onClick={() => setHide(!hide)}
          >
            {hide ? "Show completed" : "Hide completed"}
          </button>
        </div>
      </div>
    </div>
  );
}
