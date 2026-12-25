"use client";
import { useState } from "react";
import { Check, Minus, ShieldCheck } from "lucide-react";
type Role = "Viewer" | "Editor";
type Member = { id: string; name: string; role: Role };
const samples: Member[] = [
  { id: "sam", name: "Sam Rivera", role: "Viewer" },
  { id: "alex", name: "Alex Lin", role: "Editor" },
];
export default function Roles({
  initialMembers = samples,
  onChange,
}: {
  initialMembers?: Member[];
  onChange?: (id: string, to: Role, from: Role) => Promise<void>;
}) {
  const [list, update] = useState(initialMembers),
    [person, select] = useState(0),
    [draft, edit] = useState<Role>(),
    [busy, lock] = useState(false),
    [message, say] = useState("");
  const current = list[person],
    role = draft ?? current?.role,
    changed = role !== current?.role;
  async function save() {
    lock(true);
    say("");
    try {
      await onChange?.(current.id, role, current.role);
      update(list.map((m) => (m.id === current.id ? { ...m, role } : m)));
      edit(undefined);
      say(current.name + " · " + role + " access saved.");
    } catch {
      say("Access didn’t change. Please try again.");
    } finally {
      lock(false);
    }
  }
  return (
    <div className="ttteam">
      <style>{`
        .ttteam {
          container-type: inline-size;
          color: var(--card-foreground, #1b2528);
          border: 1px solid var(--border, #dfe4e5);
          font:
            14px/1.45 var(--font-sans, system-ui,
            sans-serif);
          overflow: hidden;
          border-radius: var(--radius, 18px);
          background: var(--card, white);
        }
        .ttteam * {
          box-sizing: border-box;
          min-width: 0;
        }
        .ttteam .ttteamLayout {
          display: grid;
          grid-template-columns: 42% 1fr;
        }
        .ttteam .ttteamMembers {
          background: var(--muted, #f3f6f6);
          padding: 22px 14px;
        }
        .ttteam .ttteamMembers > strong {
          display: block;
          margin: 0 8px 18px;
          font-size: 17px;
          letter-spacing: -0.5px;
        }
        .ttteam button,
        .ttteam .ttteamPair,
        .ttteam .ttteamRule,
        .ttteam .ttteamActions {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ttteam button,
        .ttteam select {
          cursor: pointer;
          background: none;
          border: 1px solid transparent;
          border-radius: var(--radius, 11px);
          font: inherit;
          color: inherit;
          padding: 10px;
        }
        .ttteam :is(select, button):focus-visible {
          outline: 2px solid #2152d8;
          outline-offset: 1px;
        }
        .ttteam :disabled {
          cursor: default;
        }
        .ttteam .ttteamWho {
          width: 100%;
          text-align: left;
          margin-bottom: 5px;
        }
        .ttteam .ttteamWho[aria-pressed="true"] {
          border-color: var(--border, #dce4e5);
          background: var(--card, white);
          box-shadow: 0 2px 6px #18272a09;
        }
        .ttteam .ttteamWho:hover {
          background: var(--card, white);
        }
        .ttteam .ttteamAvatar {
          color:#20222c;
          border-radius: 50%;
          width: 39px;
          height: 39px;
          display: grid;
          place-items: center;
          font-size: 13px;
          font-weight: 600;
          flex: none;
        }
        .ttteam .ttteamWho small {
          display: block;
          font-size: 12px;
          color: var(--muted-foreground, #5b6469);
        }
        .ttteam .ttteamEditor {
          padding: 23px;
        }
        .ttteam .ttteamPair {
          font-weight: 600;
          font-size: 17px;
          letter-spacing: -0.4px;
          margin-bottom: 15px;
        }
        .ttteam .ttteamPair svg {
          color: var(--muted-foreground, #19725c);
        }
        .ttteam label {
          font-size: 13px;
          color: var(--muted-foreground, #535a60);
        }
        .ttteam select {
          display: block;
          border: 1px solid var(--border, #cfd7da);
          width: 100%;
          margin: 6px 0 13px;
          background: var(--card, white);
        }
        .ttteam .ttteamRule {
          padding: 8px 0;
          justify-content: space-between;
          font-size: 13px;
        }
        .ttteam .ttteamActions {
          margin-top: 13px;
          justify-content: flex-end;
          flex-wrap: wrap;
          padding-top: 14px;
          border-top: 1px solid var(--border, #e6e9ea);
        }
        .ttteam .ttteamActions button {
          justify-content: center;
          padding: 10px 12px;
          font-weight: 550;
          font-size: 13px;
        }
        .ttteam .ttteamActions button:last-child {
          background: var(--primary, #154e40);
          color: var(--primary-foreground, white);
        }
        .ttteam .ttteamActions button:disabled {
          opacity: 0.5;
        }
        .ttteam [role="status"] {
          color: var(--muted-foreground, #375961);
          font-size: 13px;
          margin-top: 8px;
        }
        @container (max-width:550px) {
          .ttteam .ttteamLayout {
            grid-template-columns: 1fr;
          }
          .ttteam .ttteamMembers {
            padding: 14px;
          }
          .ttteam .ttteamMembers > strong {
            margin-bottom: 9px;
          }
          .ttteam .ttteamWho {
            padding: 7px;
          }
          .ttteam .ttteamWho span:last-child {
            display: flex;
            flex: 1;
            align-items: center;
            justify-content: space-between;
            gap: 6px;
          }
          .ttteam .ttteamEditor {
            padding: 16px;
          }
          .ttteam .ttteamActions {
            gap: 3px;
          }
          .ttteam .ttteamActions button {
            padding: 11px 8px;
          }
        }

.ttteam :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttteam,.ttteam *,.ttteam *::before,.ttteam *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttteamLayout">
        <div className="ttteamMembers">
          <strong>Members · {list.length}</strong>
          {list.map((m, i) => (
            <button
              type="button"
              className="ttteamWho"
              key={m.id}
              disabled={busy || changed}
              aria-pressed={i === person}
              onClick={() => {
                select(i);
                edit(undefined);
                say("");
              }}
            >
              <span
                className="ttteamAvatar"
                aria-hidden
                style={{ background: ["#d7ebe4", "#f7e4c8", "#e2dff4"][i % 3] }}
              >
                {m.name
                  .split(" ")
                  .map((x) => x[0])
                  .slice(0, 2)
                  .join("")}
              </span>
              <span>
                <b>{m.name}</b>
                <small>{m.role}</small>
              </span>
            </button>
          ))}
        </div>
        {!current ? (
          <div className="ttteamEditor">No members yet.</div>
        ) : (
          <div className="ttteamEditor">
            <div className="ttteamPair">
              <ShieldCheck size={21} />
              Project access
            </div>
            <label>
              Role for {current.name}
              <select
                aria-label="Role"
                value={role}
                disabled={busy}
                onChange={(e) => {
                  edit(e.target.value as Role);
                  say("");
                }}
              >
                <option>Viewer</option>
                <option>Editor</option>
              </select>
            </label>
            {[
              "View all projects",
              "Edit project content",
              "Manage billing",
            ].map((text, i) => {
              const active = i === 0 || (i === 1 && role === "Editor");
              return (
                <div className="ttteamRule" key={text}>
                  {text}
                  {active ? (
                    <Check aria-label="Allowed" size={18} color="#167457" />
                  ) : (
                    <Minus aria-label="Not allowed" color="#747d80" size={18} />
                  )}
                </div>
              );
            })}
            <div className="ttteamActions">
              <button
                type="button"
                disabled={!changed || busy}
                onClick={() => {
                  edit(undefined);
                  say("");
                }}
              >
                Discard changes
              </button>
              <button type="button" disabled={busy || !changed} onClick={save}>
                {busy ? "Saving…" : "Save role"}
              </button>
            </div>
            <div role="status">
              {message ||
                (changed ? "Save or discard before switching members." : "")}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
