"use client";
import { useState } from "react";
import {
  ArrowLeft,
  ChevronRight,
  Search,
  ThumbsUp,
  ThumbsDown,
  Package,
  Truck,
  RotateCcw,
} from "lucide-react";
type Article = { id: string; title: string; summary: string; steps: string[] };
const sample: Article[] = [
  {
    id: "track",
    title: "Track my order",
    summary: "Find the carrier and arrival estimate.",
    steps: [
      "Open Orders and select your purchase.",
      "Choose Delivery details to see the latest update.",
      "Use the tracking number to check with the carrier.",
    ],
  },
  {
    id: "change",
    title: "Change a delivery",
    summary: "Update an address before packing.",
    steps: [
      "Open the order and check its status.",
      "Choose Edit delivery before packing starts.",
      "Check the new address and select Save.",
    ],
  },
  {
    id: "return",
    title: "Return a purchase",
    summary: "Find your return label or refund status.",
    steps: [
      "Go to Orders and choose the item.",
      "Select Start return and tell us why.",
      "Save the return label from the confirmation page.",
    ],
  },
];
export default function Help({
  articles = sample,
  onRate,
  supportUrl,
}: {
  articles?: Article[];
  onRate?: (id: string, helpful: boolean) => Promise<void>;
  supportUrl?: string;
}) {
  const [q, search] = useState(""),
    [id, pick] = useState(""),
    [response, rate] = useState<"idle" | "busy" | "yes" | "no" | "failed">(
      "idle",
    );
  const current = articles.find((t) => t.id === id),
    busy = response === "busy";
  const results = articles.filter((t) =>
    [t.title, t.summary, ...t.steps]
      .join(" ")
      .toLowerCase()
      .includes(q.trim().toLowerCase()),
  );
  function reset() {
    pick("");
    rate("idle");
  }
  async function send(value: boolean) {
    if (!current) return;
    rate("busy");
    try {
      await onRate?.(current.id, value);
      rate(value ? "yes" : "no");
    } catch {
      rate("failed");
    }
  }
  return (
    <div className="tthow">
      <style>{`
        .tthow {
          container-type: inline-size;
          font:
            14px/1.5 var(--font-sans, system-ui,
            sans-serif);
          color: var(--card-foreground, #39281e);
          background: var(--card, #fffefa);
          border: 1px solid var(--border, #ebe3d8);
          border-radius: var(--radius, 20px);
          overflow: hidden;
        }
        .tthow * {
          box-sizing: border-box;
          min-width: 0;
        }
        .tthow button,
        .tthow input {
          background: none;
          border: none;
          color: inherit;
          font: inherit;
          padding: 0;
        }
        .tthow button {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          min-height: 38px;
        }
        .tthow button:focus-visible,
        .tthow label:focus-within {
          outline: 2px solid #3755e2;
          outline-offset: 2px;
        }
        .tthow .tthowHero {
          background: var(--muted, #f2e3ce);
          position: relative;
          isolation: isolate;
          padding: 24px;
          overflow: hidden;
        }
        .tthow .tthowHero:after {
          content: "?";
          font:
            italic 237px/0.75 Georgia,
            serif;
          transform: rotate(18deg);
          position: absolute;
          top: -20px;
          right: 5%;
          color: var(--muted-foreground, #d86b3d);
          z-index: -1;
        }
        .tthow .tthowHero strong,
        .tthow .tthowArticle > strong {
          font:
            normal clamp(25px, 5cqw, 38px)/1.2 Georgia,
            serif;
          letter-spacing: -1.2px;
        }
        .tthow label {
          display: flex;
          gap: 8px;
          align-items: center;
          background: var(--card, white);
          border-radius: var(--radius, 30px);
          padding: 0 15px;
          margin-top: 16px;
          min-height: 45px;
          max-width: 78%;
          box-shadow: 0 3px 10px #4c270a08;
        }
        .tthow input {
          width: 100%;
          outline: none;
        }
        .tthow .tthowResults {
          padding: 8px 23px 15px;
        }
        .tthow .tthowArticle {
          padding: 22px;
        }
        .tthow .tthowResult {
          width: 100%;
          padding: 15px 0;
          gap: 15px;
          text-align: left;
        }
        .tthow .tthowResult + .tthowResult {
          border-top: 1px solid var(--border, #eee7de);
        }
        .tthow .tthowResult i {
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: var(--muted, #f6efe6);
          color: var(--muted-foreground, #a94424);
          width: 42px;
          height: 42px;
          flex: none;
        }
        .tthow .tthowResult small {
          display: block;
          color: var(--muted-foreground, #716257);
          font-size: 13px;
        }
        .tthow .tthowResult > svg {
          margin-left: auto;
          flex: none;
        }
        .tthow .tthowResult:hover b {
          text-decoration: underline;
        }
        .tthow .tthowBack {
          font-size: 13px;
          margin-bottom: 12px;
          color: var(--foreground, #7e3c25);
        }
        .tthow ol {
          padding-left: 18px;
        }
        .tthow li {
          padding: 6px;
        }
        .tthow .tthowFeedback {
          border-top: 1px solid var(--border, #ebdfcc);
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
          padding-top: 16px;
        }
        .tthow .tthowFeedback button,
        .tthow .tthowClear {
          border: 1px solid var(--border, #e3d7c8);
          border-radius: var(--radius, 24px);
          justify-content: center;
          padding: 8px 14px;
          font-size: 13px;
        }
        .tthow a {
          color: var(--foreground, #893719);
          text-decoration: underline;
        }
        @container (max-width:450px) {
          .tthow .tthowHero,
          .tthow .tthowArticle {
            padding: 16px;
          }
          .tthow .tthowHero:after {
            font-size: 110px;
            top: 1px;
            right: 2%;
          }
          .tthow .tthowResults {
            padding: 6px 15px;
          }
          .tthow label {
            max-width: 100%;
          }
          .tthow input {
            font-size: 16px;
          }
          .tthow .tthowResult {
            gap: 10px;
          }
          .tthow .tthowResult i {
            width: 35px;
            height: 35px;
          }
        }

.tthow :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.tthow,.tthow *,.tthow *::before,.tthow *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      {!current ? (
        <>
          <div className="tthowHero">
            <strong>How can we help?</strong>
            <label>
              <Search size={17} />
              <input
                type="search"
                aria-label="Search help"
                placeholder="Search orders, returns…"
                value={q}
                onChange={(e) => search(e.target.value)}
              />
            </label>
          </div>
          <div className="tthowResults">
            {results.map((t) => {
              const Icon =
                t.id === "return"
                  ? RotateCcw
                  : t.id === "change"
                    ? Truck
                    : Package;
              return (
                <button
                  type="button"
                  key={t.id}
                  aria-label={t.title}
                  className="tthowResult"
                  onClick={() => pick(t.id)}
                >
                  <i>
                    <Icon size={19} />
                  </i>
                  <span>
                    <b>{t.title}</b>
                    <small>{t.summary}</small>
                  </span>
                  <ChevronRight size={15} />
                </button>
              );
            })}
            {!results.length && (
              <>
                <p role="status">No articles found.</p>
                <button
                  type="button"
                  className="tthowClear"
                  onClick={() => search("")}
                >
                  Clear search
                </button>
              </>
            )}
          </div>
        </>
      ) : (
        <div className="tthowArticle">
          <button
            type="button"
            className="tthowBack"
            disabled={busy}
            onClick={reset}
          >
            <ArrowLeft size={15} />
            Back to results
          </button>
          <strong>{current.title}</strong>
          <ol>
            {current.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <div className="tthowFeedback" role="status">
            {response === "yes" ? (
              "Thanks for the feedback."
            ) : response === "no" ? (
              supportUrl ? (
                <a href={supportUrl}>Contact support</a>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    search("");
                  }}
                >
                  Browse other articles
                </button>
              )
            ) : (
              <>
                {response === "failed"
                  ? "Couldn’t send feedback. Try again."
                  : busy
                    ? "Sending…"
                    : "Did this help?"}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => send(true)}
                >
                  <ThumbsUp size={14} />
                  Helpful
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => send(false)}
                >
                  <ThumbsDown size={14} />
                  Still stuck
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
