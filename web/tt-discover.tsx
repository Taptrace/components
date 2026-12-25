"use client";
import { useState } from "react";
import { AudioLines, Check, Plus } from "lucide-react";
type Mix = {
  id: string;
  title: string;
  subtitle: string;
  art: string;
  recent?: boolean;
};
const albums: Mix[] = [
  {
    id: "evening",
    title: "Evening sun",
    subtitle: "Warm soul · 42 min",
    art: "radial-gradient(circle at 50% 46%,#ffdb80 0 26%, transparent 27%),linear-gradient(16deg,#462125 32%,#e35b2c 33%,#f69e62)",
    recent: true,
  },
  {
    id: "morning",
    title: "Slow mornings",
    subtitle: "Piano · 55 min",
    art: "repeating-radial-gradient(ellipse at bottom left,#d5e4ea 0 7%,#6491a7 7.2% 13%)",
    recent: true,
  },
  {
    id: "hills",
    title: "Paper hills",
    subtitle: "Acoustic · 38 min",
    art: "linear-gradient(33deg,#193e29 36%,transparent 36%),linear-gradient(-33deg,#a7b845 48%,#f4e9b6 48%)",
  },
  {
    id: "after",
    title: "After hours",
    subtitle: "Electronic · 61 min",
    art: "repeating-conic-gradient(from 12deg at 50% 50%,#222045 0 12deg,#d1a5ee 12deg 24deg)",
  },
];
export default function Discover({
  mixes = albums,
  initialSaved = [],
  onSave,
}: {
  mixes?: Mix[];
  initialSaved?: string[];
  onSave?: (id: string, save: boolean) => Promise<void>;
}) {
  const [view, tab] = useState("Recent"),
    [choice, pick] = useState(""),
    [saved, update] = useState(initialSaved),
    [busy, wait] = useState(false),
    [error, fail] = useState(false);
  const list = mixes.filter((m) =>
    view === "Recent"
      ? m.recent
      : view === "Explore"
        ? !m.recent
        : saved.includes(m.id),
  );
  const active = list.find((m) => m.id === choice) ?? list[0];
  const has = !!active && saved.includes(active.id);
  async function toggle() {
    if (!active || busy) return;
    wait(true);
    fail(false);
    try {
      await onSave?.(active.id, !has);
      update(
        has ? saved.filter((v) => v !== active.id) : [...saved, active.id],
      );
    } catch {
      fail(true);
    } finally {
      wait(false);
    }
  }
  return (
    <div className="ttwave">
      <style>{`
        .ttwave {
          container-type: inline-size;
          background: var(--card, #151514);
          color: var(--card-foreground, #fff);
          font:
            14px/1.45 var(--font-sans, system-ui,
            sans-serif);
          border-radius: var(--radius, 22px);
          overflow: hidden;
        }
        .ttwave * {
          box-sizing: border-box;
          min-width: 0;
        }
        .ttwave button {
          background: none;
          color: inherit;
          font: inherit;
          border: none;
          padding: 0;
          cursor: pointer;
        }
        .ttwave button:focus-visible {
          outline: 2px solid #eeff98;
          outline-offset: 2px;
        }
        .ttwave .ttwaveTop,
        .ttwave .ttwavePills,
        .ttwave .ttwaveBrand,
        .ttwave .ttwaveTrack,
        .ttwave .ttwaveSave {
          display: flex;
          align-items: center;
          gap: 9px;
        }
        .ttwave .ttwaveTop {
          padding: 21px;
          justify-content: space-between;
        }
        .ttwave .ttwaveBrand {
          font-size: 21px;
          font-weight: 650;
          letter-spacing: -1px;
        }
        .ttwave .ttwaveBrand svg {
          color: var(--primary, #e6ff92);
        }
        .ttwave .ttwavePills {
          gap: 3px;
          background: var(--muted, #292927);
          border-radius: 30px;
          padding: 4px;
        }
        .ttwave .ttwavePills button {
          padding: 8px 16px;
          border-radius: 30px;
          font-size: 13px;
        }
        .ttwave .ttwavePills button[aria-pressed="true"] {
          background: #f9f8ef;
          color: #1e1f17;
        }
        .ttwave .ttwaveSplit {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px;
          padding: 2px 22px 24px;
        }
        .ttwave .ttwaveSide {
          align-self: center;
        }
        .ttwave .ttwaveSleeve {
          position: relative;
          display: grid;
          place-items: center;
          min-height: 230px;
          background: var(--muted, #242421);
          border-radius: 15px;
          overflow: hidden;
        }
        .ttwave .ttwaveAlbum {
          width: 56%;
          position: relative;
          left: -9%;
          aspect-ratio: 1;
          display: grid;
          align-items: end;
          padding: 5%;
          font:
            italic bold 4.2cqw/0.99 Georgia,
            serif;
          letter-spacing: -0.07em;
          box-shadow: 0 12px 22px #0007;
          text-shadow: 0 2px 16px #2315065c;
          border: 1px solid #ffffff21;
          isolation: isolate;
          overflow-wrap:anywhere;animation: waveIn 0.28s ease;
        }
        .ttwave .ttwaveDisc {
          position: absolute;
          width: 52%;
          aspect-ratio: 1;
          right: 10%;
          border-radius: 50%;
          background:
            radial-gradient(circle, #171716 2%, #e9f6ac 2.5% 20%, transparent 20.4%),
            conic-gradient(#fff1, transparent, #fff3, transparent, #fff1),
            repeating-radial-gradient(circle, #050505 0 2px, #191919 2px 3px);
          box-shadow: 0 8px 22px #0006;
        }
        .ttwave .ttwaveSide > strong {
          font-size: 22px;
          letter-spacing: -0.9px;
          display: block;
          margin: 0 0 15px;
        }
        .ttwave button.ttwaveTrack {
          justify-content: flex-start;
          width: 100%;
          padding: 9px;
          border-radius: 12px;
          text-align: left;
          gap: 13px;
        }
        .ttwave .ttwaveTrack i {
          width: 44px;
          height: 44px;
          border-radius: 6px;
          flex: none;
        }
        .ttwave .ttwaveTrack[aria-pressed="true"] {
          background: var(--muted, #31312d);
        }
        .ttwave .ttwaveTrack:hover {
          background: var(--muted, #373733);
        }
        .ttwave .ttwaveTrack small {
          display: block;
          color: var(--muted-foreground, #bdbdb6);
          font-size: 12px;
        }
        .ttwave .ttwaveTrack svg {
          margin-left: auto;
          color: var(--primary, #e4fe99);
        }
        .ttwave .ttwaveSave {
          margin-top: 20px;
          border-radius: 24px;
          background: #e4fe99;
          color: #1a1b14;
          font-weight: 600;
          padding: 12px 18px;
          justify-content: center;
          width: 100%;
        }
        .ttwave .ttwaveEmpty {
          padding: 48px 22px;
          text-align: center;
        }
        @keyframes waveIn {
          from {
            transform: translateX(8%) rotate(3deg);
            opacity: 0.6;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ttwave .ttwaveAlbum {
            animation: none;
          }
        }
        @container (max-width:540px) {
          .ttwave .ttwaveSplit {
            grid-template-columns: 1fr;
            padding: 0 14px 16px;
            gap: 14px;
          }
          .ttwave .ttwaveSleeve {
            min-height: 0;
            padding: 16px 0;
          }
          .ttwave .ttwaveAlbum {
            font-size: 8cqw;
          }
          .ttwave .ttwaveTop {
            padding: 14px;
            flex-wrap: wrap;
          }
          .ttwave .ttwavePills {
            width: 100%;
          }
          .ttwave .ttwavePills button {
            flex: 1;
            padding: 8px;
          }
          .ttwave .ttwaveSide > strong {
            font-size: 18px;
            margin-bottom: 6px;
          }
          .ttwave .ttwaveSave {
            margin-top: 10px;
          }
        }

.ttwave :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttwave,.ttwave *,.ttwave *::before,.ttwave *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttwaveTop">
        <div className="ttwaveBrand">
          <AudioLines />
          Wave
        </div>
        <div className="ttwavePills">
          {["Recent", "Explore", "Saved"].map((v) => (
            <button
              type="button"
              key={v}
              disabled={busy}
              aria-pressed={view === v}
              onClick={() => {
                tab(v);
                pick("");
                fail(false);
              }}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
      {active ? (
        <div className="ttwaveSplit">
          <div className="ttwaveSleeve" aria-hidden>
            <div className="ttwaveDisc" />
            <div
              className="ttwaveAlbum"
              key={active.id}
              style={{ background: active.art }}
            >
              {active.title}
            </div>
          </div>
          <div className="ttwaveSide">
            <strong>
              {view === "Recent"
                ? "Back in rotation"
                : view === "Explore"
                  ? "New to you"
                  : "Your collection"}
            </strong>
            {list.map((m) => (
              <button
                type="button"
                className="ttwaveTrack"
                disabled={busy}
                aria-pressed={m.id === active.id}
                aria-label={m.title}
                key={m.id}
                onClick={() => {
                  pick(m.id);
                  fail(false);
                }}
              >
                <i style={{ background: m.art }} />
                <span>
                  <b>{m.title}</b>
                  <small>{m.subtitle}</small>
                </span>
                {saved.includes(m.id) && <Check size={16} />}
              </button>
            ))}
            <button
              type="button"
              disabled={busy}
              className="ttwaveSave"
              onClick={toggle}
            >
              {has ? <Check size={17} /> : <Plus size={17} />}
              {busy ? "Updating…" : has ? "Remove mix" : "Save mix"}
            </button>
            {error && (
              <p role="alert">Couldn’t update your library. Try again.</p>
            )}
          </div>
        </div>
      ) : (
        <div className="ttwaveEmpty" role="status">
          {view === "Saved"
            ? "No saved mixes yet. Choose a mix in Explore to save it here."
            : "No mixes here yet."}
        </div>
      )}
    </div>
  );
}
