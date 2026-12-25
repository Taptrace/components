"use client";
import { useState } from "react";
import { ArrowUp, ArrowDownWideNarrow } from "lucide-react";
type Idea = { id: string; title: string; details: string; votes: number };
const sample: Idea[] = [
  {
    id: "offline",
    title: "Offline mode",
    details: "Keep maps available beyond cell coverage.",
    votes: 31,
  },
  {
    id: "export",
    title: "Export a trip",
    details: "Send your route to another device.",
    votes: 12,
  },
  {
    id: "family",
    title: "Family sharing",
    details: "Plan one trip with everyone.",
    votes: 24,
  },
];
export default function Vote({
  ideas = sample,
  initialVote = "",
  onVote,
}: {
  ideas?: Idea[];
  initialVote?: string;
  onVote?: (next: string | null) => Promise<void>;
}) {
  const [id, pick] = useState(initialVote),
    [sort, order] = useState(false),
    [busy, lock] = useState(false),
    [error, fail] = useState(false);
  const counts = ideas.map((i) => ({
    ...i,
    votes: i.votes + Number(id === i.id) - Number(initialVote === i.id),
  }));
  const total = counts.reduce((n, i) => n + i.votes, 0);
  const selected = counts.find((i) => i.id === id);
  async function vote(key: string) {
    const next = key === id ? "" : key;
    lock(true);
    fail(false);
    try {
      await onVote?.(next || null);
      pick(next);
    } catch {
      fail(true);
    } finally {
      lock(false);
    }
  }
  return (
    <div className="ttideas">
      <style>{`
        .ttideas {
          container-type: inline-size;
          font:
            14px/1.45 var(--font-sans, system-ui,
            sans-serif);
          color: var(--card-foreground, #1d3630);
          border: 1px solid var(--border, #dfe6df);
          background: var(--card, white);
          border-radius: var(--radius, 20px);
          overflow: hidden;
        }
        .ttideas * {
          box-sizing: border-box;
        }
        .ttideas .ttideasBanner {
          background: var(--muted, #e2edda);
          position: relative;
          overflow: hidden;
          padding: 26px;
          isolation: isolate;
        }
        .ttideas .ttideasBanner:after {
          content: "";
          position: absolute;
          inset: -20% -5% -160% 51%;
          background: repeating-radial-gradient(
            ellipse,
            #59886970 0 1px,
            transparent 2px 10px
          );
          border-radius: 50%;
          transform: rotate(24deg);
          z-index: -1;
        }
        .ttideas .ttideasBanner strong {
          display: block;
          font:
            normal clamp(25px, 4.6cqw, 39px)/1.06 Georgia,
            serif;
          letter-spacing: -0.05em;
          margin-top: 10px;
        }
        .ttideas .ttideasTools,
        .ttideas button {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ttideas .ttideasTools {
          justify-content: space-between;
          padding: 12px 22px 4px;
          color: var(--muted-foreground, #52665d);
          font-size: 13px;
        }
        .ttideas button {
          cursor: pointer;
          background: none;
          color: inherit;
          font: inherit;
          border: 0;
          padding: 8px 0;
          text-align: left;
        }
        .ttideas button:focus-visible {
          outline: 2px solid #3256dd;
          outline-offset: 2px;
        }
        .ttideas .ttideasEntry {
          width: calc(100% - 32px);
          margin: 0 16px;
          border-radius: var(--radius, 12px);
          padding: 12px;
          gap: 14px;
        }
        .ttideas .ttideasEntry:hover {
          background: var(--muted, #f6f8f5);
        }
        .ttideas .ttideasEntry[aria-pressed="true"] {
          background: var(--muted, #edf5ea);
        }
        .ttideas .ttideasScore {
          display: grid;
          justify-items: center;
          width: 45px;
          border-radius: var(--radius, 10px);
          border: 1px solid var(--border, #d6e1d8);
          padding: 5px;
          flex: none;
          font-weight: 650;
        }
        .ttideas [aria-pressed="true"] .ttideasScore {
          background: var(--primary, #19533f);
          color: var(--primary-foreground, white);
        }
        .ttideas .ttideasDesc {
          flex: 1;
        }
        .ttideas small {
          display: block;
          color: var(--muted-foreground, #5b6c64);
          font-size: 13px;
        }
        .ttideas .ttideasLine {
          display: block;
          background: var(--muted, #eef0ed);
          height: 4px;
          border-radius: 5px;
          margin-top: 8px;
        }
        .ttideas .ttideasLine i {
          display: block;
          height: 100%;
          background: #709b7b;
          border-radius: 5px;
          transition: width 0.22s;
        }
        .ttideas [role="status"] {
          padding: 16px 24px;
          background: var(--muted, #fafbf9);
          border-top: 1px solid var(--border, #e6ebe6);
          margin-top: 12px;
          font-size: 13px;
        }
        @container (max-width:450px) {
          .ttideas .ttideasEntry {
            margin: 0 6px;
            width: calc(100% - 12px);
            gap: 10px;
          }
          .ttideas .ttideasBanner {
            padding: 18px;
          }
          .ttideas .ttideasTools {
            padding: 10px 15px;
          }
          .ttideas .ttideasBanner:after {
            opacity: 0.42;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ttideas .ttideasLine i {
            transition: none;
          }
        }

.ttideas :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttideas,.ttideas *,.ttideas *::before,.ttideas *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttideasBanner">
        Ridge · Next release<strong>What should we build?</strong>
      </div>
      <div className="ttideasTools">
        {total} votes
        <button type="button" aria-pressed={sort} onClick={() => order(!sort)}>
          <ArrowDownWideNarrow size={16} />
          {sort ? "Original order" : "Sort by votes"}
        </button>
      </div>
      {(sort ? counts.sort((a, b) => b.votes - a.votes) : counts).map((i) => (
        <button
          type="button"
          className="ttideasEntry"
          key={i.id}
          aria-label={i.title + " · " + i.votes}
          aria-pressed={i.id === id}
          disabled={busy}
          onClick={() => vote(i.id)}
        >
          <span className="ttideasScore">
            <ArrowUp size={16} />
            {i.votes}
          </span>
          <span className="ttideasDesc">
            <b>{i.title}</b>
            <small>{i.details}</small>
            <span className="ttideasLine">
              <i style={{ width: (100 * i.votes) / (total || 1) + "%" }} />
            </span>
          </span>
        </button>
      ))}
      <div role="status">
        {busy
          ? "Saving vote…"
          : error
            ? "Your vote hasn’t changed. Try again."
            : selected
              ? "You voted for " +
                selected.title +
                ". Select another idea to move your vote."
              : "One vote per person. Choose an idea to support it."}
      </div>
    </div>
  );
}
