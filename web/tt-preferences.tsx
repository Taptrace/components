"use client";
import { useState } from "react";
import {
  Route,
  Trees,
  CalendarDays,
  Backpack,
  MailCheck,
  Check,
} from "lucide-react";
const topics = [
  ["Trip changes", "Route updates and closures", Route],
  ["New trails", "Fresh routes in your area", Trees],
  ["Local events", "Group walks and meetups", CalendarDays],
  ["Gear tips", "Field notes from our guides", Backpack],
] as const;
type Topic = (typeof topics)[number][0];
export default function Preferences({
  initial = ["Trip changes"],
  onSave,
}: {
  initial?: Topic[];
  onSave?: (topics: Topic[]) => Promise<void>;
}) {
  const [saved, store] = useState(initial),
    [draft, set] = useState(initial),
    [notice, say] = useState(""),
    [saving, wait] = useState(false);
  const changed = topics.some(
    ([id]) => draft.includes(id) !== saved.includes(id),
  );
  async function save() {
    if (saving) return;
    wait(true);
    say("");
    try {
      await onSave?.(draft);
      store(draft);
      say(onSave ? "Preferences saved" : "Demo preferences saved");
    } catch {
      say("Save failed. Your changes are still here.");
    } finally {
      wait(false);
    }
  }
  return (
    <div className="ttdigest">
      <style>{`
        .ttdigest {
          container-type: inline-size;
          overflow: hidden;
          background: var(--card, white);
          border: 1px solid var(--border, #dfe5df);
          border-radius: var(--radius, 20px);
          color: var(--card-foreground, #153326);
          font: 500 14px/1.5 var(--font-sans, system-ui);
          text-align: left;
          box-shadow: 0 12px 30px #122c1c0b;
        }
        .ttdigest * {
          box-sizing: border-box;
        }
        .ttdigest .digbody {
          display: grid;
          grid-template-columns: 40% 1fr;
          align-items: start;
          gap: 4%;
          padding: clamp(16px, 4cqw, 30px);
        }
        .ttdigest .digsummary {
          isolation: isolate;
          overflow: hidden;
          border-radius: var(--radius, 16px);
          background: #113e33;
          color: #fafae8;
          padding: 24px;
          position: relative;
          min-height: 285px;
        }
        .ttdigest .digsummary:after {
          content: "";
          position: absolute;
          inset: 48% -65% -100% -35%;
          background: repeating-radial-gradient(
            ellipse at center,
            transparent 0 7px,
            #c8e99755 8px 9px
          );
          transform: rotate(-22deg);
          z-index: -1;
        }
        .ttdigest .digsummary b {
          display: block;
          font: 500 29px/1.1 Georgia;
          letter-spacing: -0.9px;
          margin: 15px 0 24px;
          max-width: 170px;
        }
        .ttdigest .digsummary small {
          color: #c7daab;
          display: block;
          margin-bottom: 6px;
        }
        .ttdigest .digsummary span {
          display: inline-block;
          border-radius: var(--radius, 8px);
          background: var(--card, #fffde8);
          color: var(--foreground, #153326);
          font-size: 12px;
          margin: 0 4px 4px 0;
          padding: 4px 8px;
        }
        .ttdigest .rowlabel {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          padding: 12px 0;
          border-bottom: 1px solid var(--border, #e7ebe5);
          position: relative;
        }
        .ttdigest .rowlabel small {
          display: block;
          font-size: 12px;
          color: var(--muted-foreground, #657169);
          font-weight: 450;
        }
        .ttdigest .rowlabel svg {
          flex: none;
        }
        .ttdigest .rowlabel input {
          width: 21px;
          height: 21px;
          position: absolute;
          right: 0;
          opacity: 0;
          cursor: pointer;
        }
        .ttdigest .indicator {
          display: grid;
          place-items: center;
          width: 21px;
          height: 21px;
          border-radius: var(--radius, 7px);
          border: 1px solid var(--border, #afbeb8);
          flex: none;
          margin-left: auto;
          color: transparent;
        }
        .ttdigest input:checked + .indicator {
          background: #185740;
          color: white;
          border-color: #185740;
        }
        .ttdigest input:focus-visible + .indicator {
          outline: 2px solid #2158df;
          outline-offset: 2px;
        }
        .ttdigest .actions {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          flex-wrap: wrap;
          padding: 16px clamp(16px, 4cqw, 30px);
          border-top: 1px solid var(--border, #e7ebe5);
          background: var(--card, #fbfcfa);
        }
        .ttdigest button {
          font: inherit;
          font-size: 13px;
          cursor: pointer;
          border: 0;
          background: none;
          padding: 12px 10px;
          border-radius: var(--radius, 10px);
          color: inherit;
        }
        .ttdigest button:last-child {
          background: var(--primary, #154f3b);
          color: var(--primary-foreground, white);
          padding-inline: 14px;
        }
        .ttdigest button:disabled {
          opacity: 0.6;
        }
        .ttdigest [role="status"] {
          font-size: 13px;
          color: var(--muted-foreground, #4d6355);
        }
        @container (max-width:590px) {
          .ttdigest .digbody {
            display: block;
          }
          .ttdigest .digsummary {
            min-height: 0;
            padding: 16px;
          }
          .ttdigest .digsummary b {
            font-size: 23px;
            margin: 0 0 10px;
            max-width: none;
          }
          .ttdigest .digsummary > svg {
            float: right;
          }
          .ttdigest .actions {
            gap: 6px;
          }
          .ttdigest .actions > div:last-child {
            display: flex;
            flex-wrap: wrap;
            gap: 4px;
          }
          .ttdigest button {
            padding: 10px 6px;
            font-size: 12px;
          }
          .ttdigest button:last-child {
            padding-inline: 10px;
          }
        }

.ttdigest :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttdigest,.ttdigest *,.ttdigest *::before,.ttdigest *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="digbody">
        <div className="digsummary">
          <MailCheck size={25} />
          <b>Your weekly digest</b>
          <small>Saved email topics</small>
          {saved.length ? (
            saved.map((t) => <span key={t}>{t}</span>)
          ) : (
            <span>Email paused</span>
          )}
        </div>
        <div>
          {topics.map(([id, hint, Icon]) => (
            <label className="rowlabel" key={id}>
              <Icon size={20} />
              <span>
                {id}
                <small>{hint}</small>
              </span>
              <input
                type="checkbox"
                aria-label={id}
                checked={draft.includes(id)}
                disabled={saving}
                onChange={() => {
                  set(
                    draft.includes(id)
                      ? draft.filter((t) => t !== id)
                      : [...draft, id],
                  );
                  say("");
                }}
              />
              <span className="indicator" aria-hidden="true">
                <Check size={15} />
              </span>
            </label>
          ))}
        </div>
      </div>
      <div className="actions">
        <div role="status">
          {notice || (changed ? "Unsaved changes" : "Up to date")}
        </div>
        <div>
          <button
            type="button"
            disabled={saving}
            onClick={() => {
              set(saved);
              say("Edits discarded");
            }}
          >
            Discard edits
          </button>
          <button type="button" disabled={saving} onClick={save}>
            {saving ? "Saving…" : "Save preferences"}
          </button>
        </div>
      </div>
    </div>
  );
}
