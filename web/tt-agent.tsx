"use client";
import { useState, useRef } from "react";
import {
  ScanSearch,
  Check,
  ShieldCheck,
  FilePenLine,
  SquareMousePointer,
  LockKeyhole,
  X,
  RotateCcw,
} from "lucide-react";

export type Proposal = {
  id: string;
  original: string;
  replacement: string;
  reason: string;
  total: string;
};
const sample: Proposal = {
  id: "checkout-48",
  original: "Continue",
  replacement: "Pay $48.00",
  total: "$48.00",
  reason:
    "“Continue” doesn’t tell shoppers that this click charges their card.",
};
type Decision = "approve" | "reject";
type State =
  "ready" | "inspected" | "proposed" | "review" | "approved" | "rejected";
const actions = {
  ready: "Start run",
  inspected: "Show suggestion",
  proposed: "Review change",
  review: "Approve edit",
  approved: "Run again",
  rejected: "Start over",
};
const steps = [
  ["Inspect the screen", ScanSearch],
  ["Prepare a change", FilePenLine],
  ["Request approval", ShieldCheck],
  ["Apply to preview", SquareMousePointer],
] as const;

// Bind each ID to a specific server-side revision. Verify permission and revision on every decision.
export default function Agent({
  proposal = sample,
  onDecision,
}: {
  proposal?: Proposal;
  onDecision?: (id: string, decision: Decision) => Promise<void>;
}) {
  const [snapshot, freeze] = useState<Proposal | null>(null),
    [state, set] = useState<State>("ready"),
    [busy, wait] = useState<Decision | null>(null),
    [error, fail] = useState(false);
  const sending = useRef(false);
  const change = snapshot ?? proposal;
  const approved = state === "approved",
    rejected = state === "rejected",
    finished = approved || rejected;
  const index = {
    ready: 0,
    inspected: 1,
    proposed: 2,
    review: 2,
    approved: 4,
    rejected: 2,
  }[state];
  const outdated = !!snapshot && proposal.id !== snapshot.id && !finished;
  function reset() {
    freeze(null);
    set("ready");
    fail(false);
  }
  async function decide(decision: Decision) {
    if (state !== "review" || sending.current || outdated) return;
    sending.current = true;
    wait(decision);
    fail(false);
    try {
      await onDecision?.(change.id, decision);
      set(decision === "approve" ? "approved" : "rejected");
    } catch {
      fail(true);
    } finally {
      sending.current = false;
      wait(null);
    }
  }
  function next() {
    if (outdated || finished) {
      reset();
      return;
    }
    if (state === "ready") {
      freeze({ ...proposal });
      set("inspected");
    } else if (state === "inspected") set("proposed");
    else if (state === "proposed") set("review");
    else void decide("approve");
  }
  return (
    <div className="ttapprove">
      <style>{`
        .ttapprove {
          background: var(--card, #fff);
          border: 1px solid var(--border, #e2e5e9);
          box-shadow: 0 9px 30px #2432460d;
          border-radius: var(--radius, 19px);
          overflow: hidden;
          color: var(--card-foreground, #222831);
          text-align: left;
          font: 500 14px/1.45 var(--font-sans, system-ui);
          container-type: inline-size;
          overflow-wrap: anywhere;
        }
        .ttapprove * {
          box-sizing: border-box;
        }
        .ttapprove .approval-headrow,
        .ttapprove .approval-statusline,
        .ttapprove .approval-amount,
        .ttapprove .approval-decision,
        .ttapprove .approval-stage,
        .ttapprove button {
          display: flex;
          align-items: center;
          gap: 9px;
        }
        .ttapprove .approval-headrow,
        .ttapprove .approval-amount {
          justify-content: space-between;
        }
        .ttapprove .approval-headrow {
          padding: 18px 22px;
          border-bottom: 1px solid var(--border, #e8eaed);
        }
        .ttapprove .approval-headrow strong {
          letter-spacing: -0.5px;
          font-size: 17px;
        }
        .ttapprove .approval-statusline {
          background: var(--muted, #f1f3f6);
          color: var(--muted-foreground, #465465);
          border-radius: var(--radius, 24px);
          padding: 5px 10px;
          font-size: 12px;
        }
        .ttapprove .approval-work {
          display: grid;
          grid-template-columns: 36% 1fr;
        }
        .ttapprove .approval-stages {
          padding: 26px 18px;
          background: var(--muted, #f9fafb);
          border-right: 1px solid var(--border, #e8eaed);
        }
        .ttapprove .approval-stage {
          padding: 12px 0;
          position: relative;
          color: var(--muted-foreground, #67717c);
          font-size: 13px;
        }
        .ttapprove .approval-stage svg {
          flex: none;
          border-radius: 50%;
          padding: 6px;
          background: var(--card, white);
          border: 1px solid var(--border, #dde1e6);
        }
        .ttapprove .approval-stage:not(:first-child):before {
          content: "";
          position: absolute;
          width: 1px;
          height: 24px;
          left: 15px;
          top: -12px;
          background: var(--muted, #d7dce1);
        }
        .ttapprove .approval-stage[data-done="true"] svg {
          background: var(--muted, #e1f3ea);
          color: var(--foreground, #126044);
          border-color: var(--border, #e1f3ea);
        }
        .ttapprove .approval-stage[aria-current="step"] {
          color: var(--foreground, #162843);
          font-weight: 650;
        }
        .ttapprove .approval-stage[aria-current="step"] svg {
          color: white;
          background: #243349;
        }
        .ttapprove .approval-inspect {
          padding: clamp(18px, 4cqw, 32px);
          min-width: 0;
        }
        .ttapprove .approval-inspect strong {
          display: block;
          font-size: 23px;
          letter-spacing: -0.8px;
          margin-bottom: 6px;
        }
        .ttapprove .approval-reason {
          font-weight: 400;
          color: var(--muted-foreground, #576373);
          min-height: 44px;
        }
        .ttapprove .approval-receipt {
          border: 1px solid var(--border, #e3e5e9);
          padding: 17px;
          margin: 18px 0;
          background: var(--card, #fff);
          border-radius: var(--radius, 14px);
          box-shadow: 0 4px 12px #1e344009;
        }
        .ttapprove .approval-amount {
          padding-bottom: 14px;
          border-bottom: 1px dashed var(--border, #d8dfe3);
          margin-bottom: 14px;
        }
        .ttapprove .approval-buttonlook {
          display: block;
          background: var(--primary, #1c293c);
          color: var(--primary-foreground, white);
          text-align: center;
          padding: 12px;
          border-radius: var(--radius, 9px);
        }
        .ttapprove .approval-delta {
          font:
            500 14px/1.6 ui-monospace,
            monospace;
          display: block;
          padding: 7px 11px;
          background: var(--muted, #fff1ed);
          color: var(--foreground, #962d12);
          border-radius: 6px;
          margin-top: 5px;
        }
        .ttapprove .approval-delta + div {
          background: var(--muted, #e3f7ec);
          color: var(--foreground, #115637);
        }
        .ttapprove .approval-decision {
          flex-wrap: wrap;
        }
        .ttapprove button {
          background: var(--primary, #203de0);
          border: 1px solid transparent;
          border-radius: var(--radius, 10px);
          color: var(--primary-foreground, white);
          cursor: pointer;
          font: inherit;
          padding: 11px;
          flex: 1 1 auto;
          justify-content: center;
        }
        .ttapprove button:hover {
          background: var(--primary, #122bc1);
        }
        .ttapprove button.approval-decline {
          color: var(--foreground, #344051);
          background: var(--card, white);
          border-color: var(--border, #dce1e7);
        }
        .ttapprove button.approval-decline:hover {
          background: var(--muted, #f8f9fb);
        }
        .ttapprove button:disabled {
          opacity: 0.55;
          cursor: wait;
        }
        .ttapprove [role="alert"] {
          font-size: 13px;
          color: var(--foreground, #a42f18);
          margin-bottom: 10px;
        }
        @container (max-width:605px) {
          .ttapprove .approval-work {
            display: block;
          }
          .ttapprove .approval-stages {
            display: flex;
            justify-content: space-between;
            gap: 4px;
            padding: 12px 8px;
            border: 0;
          }
          .ttapprove .approval-stage {
            flex: 1;
            flex-direction: column;
            text-align: center;
            font-size: 11px;
            line-height: 1.3;
            padding: 0;
            gap: 5px;
          }
          .ttapprove .approval-stage:not(:first-child):before {
            display: none;
          }
          .ttapprove .approval-headrow {
            padding: 13px;
          }
          .ttapprove .approval-headrow strong {
            font-size: 15px;
          }
          .ttapprove .approval-statusline {
            font-size: 11px;
            gap: 3px;
          }
          .ttapprove .approval-decision button {
            font-size: 13px;
          }
          .ttapprove .approval-inspect strong {
            font-size: 21px;
          }
        }

.ttapprove :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttapprove,.ttapprove *,.ttapprove *::before,.ttapprove *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="approval-headrow">
        <strong>Review checkout</strong>
        <span className="approval-statusline">
          <LockKeyhole size={13} />
          {onDecision ? "Preview" : "Sandbox"}
        </span>
      </div>
      <div className="approval-work">
        <div className="approval-stages">
          {steps.map(([label, Icon], i) => {
            const Mark = i < index ? Check : rejected && i === 2 ? X : Icon;
            return (
              <div
                className="approval-stage"
                key={label}
                aria-current={index === i ? "step" : undefined}
                data-done={i < index}
              >
                <Mark size={30} />
                {label}
              </div>
            );
          })}
        </div>
        <div className="approval-inspect">
          <div aria-live="polite">
            <strong>
              {outdated
                ? "New revision available"
                : {
                    ready: "Check the payment button",
                    inspected: "One issue found",
                    proposed: "Proposed edit",
                    review: "Needs permission",
                    approved: "Preview updated",
                    rejected: "Change rejected",
                  }[state]}
            </strong>
            <div className="approval-reason">
              {outdated
                ? "The proposal changed. Review the new version before deciding."
                : state === "ready"
                  ? "Can shoppers tell what happens when they press this button?"
                  : approved
                    ? "The button now shows the charge."
                    : rejected
                      ? "Original label kept."
                      : state === "review"
                        ? "Approve this label change for the preview only."
                        : change.reason}
            </div>
            <div className="approval-receipt">
              <div className="approval-amount">
                Order total <b>{change.total}</b>
              </div>
              {state === "review" || state === "proposed" ? (
                <>
                  <div className="approval-delta">− {change.original}</div>
                  <div className="approval-delta">+ {change.replacement}</div>
                </>
              ) : (
                <span className="approval-buttonlook">
                  {approved ? change.replacement : change.original}
                </span>
              )}
            </div>
          </div>
          {error && (
            <div role="alert">
              Couldn’t confirm the decision. Check the preview before retrying.
            </div>
          )}
          <div className="approval-decision">
            {state === "review" && !outdated && (
              <button
                type="button"
                className="approval-decline"
                disabled={!!busy}
                onClick={() => decide("reject")}
              >
                {busy === "reject" ? "Rejecting…" : "Reject edit"}
              </button>
            )}
            <button type="button" disabled={!!busy} onClick={next}>
              {finished && <RotateCcw size={15} />}
              {busy === "approve"
                ? "Applying…"
                : outdated
                  ? "Review new version"
                  : actions[state]}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
