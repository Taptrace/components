"use client";
import { useRef, useState } from "react";
import { Boxes, CalendarDays, Check, RotateCcw } from "lucide-react";
type Props = {
  plan?: string;
  amount?: string;
  cancellationTerms?: string;
  renewalDate?: string;
  initialRenewing?: boolean;
  // Return the verified renewal state. Never assume a successful network request changed it.
  setRenewing?: (renew: boolean) => Promise<boolean>;
};
export default function Cancel({
  plan = "Studio",
  amount = "$15 monthly",
  cancellationTerms = "There’s no cancellation fee.",
  renewalDate = "31 May",
  initialRenewing = true,
  setRenewing,
}: Props) {
  const [active, update] = useState(initialRenewing),
    [review, ask] = useState(false),
    [busy, wait] = useState(false),
    [error, fail] = useState(false),
    [resumed, record] = useState(false);
  const lock = useRef(false);
  async function commit() {
    if (lock.current) return;
    lock.current = true;
    wait(true);
    fail(false);
    try {
      const verified = setRenewing ? await setRenewing(!active) : !active;
      if (verified !== !active) throw Error("Unexpected renewal status");
      update(verified);
      ask(false);
      record(verified);
    } catch {
      fail(true);
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  return (
    <div className="ttrenew">
      <style>{`
        .ttrenew {
          container-type: inline-size;
          text-align: left;
          font: 500 14px/1.5 var(--font-sans, system-ui);
          color: var(--card-foreground, #192033);
          background: var(--card, white);
          margin: auto;
          max-width: 620px;
          overflow-wrap: anywhere;
          border: 1px solid var(--border, #dee3ed);
          box-shadow: 0 15px 44px #1f304010;
          border-radius: var(--radius, 21px);
        }
        .ttrenew * {
          box-sizing: border-box;
        }
        .ttrenew .renewbody {
          padding: clamp(18px, 5cqw, 32px);
        }
        .ttrenew .renewtop,
        .ttrenew .renewline,
        .ttrenew .renewactions,
        .ttrenew button,
        .ttrenew .renewmarker {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .ttrenew .renewtop {
          flex-wrap: wrap;
          gap: 14px;
        }
        .ttrenew .renewtop b {
          font-size: 20px;
          letter-spacing: -0.75px;
        }
        .ttrenew .renewtop small {
          display: block;
          font-size: 13px;
          color: var(--muted-foreground, #586379);
        }
        .ttrenew .planicon {
          padding: 12px;
          color: white;
          border-radius: var(--radius, 15px);
          background: linear-gradient(145deg, #4b6383, #182239);
          box-shadow: inset 0 1px 2px #ffffff40;
        }
        .ttrenew .renewmarker {
          margin-left: auto;
          font-size: 12px;
          gap: 5px;
          font-weight: 600;
          color: var(--muted-foreground, #1c624e);
          background: var(--muted, #e6f6ed);
          padding: 5px 9px;
          border-radius: var(--radius, 30px);
        }
        .ttrenew .renewmarker[data-active="false"] {
          background: var(--muted, #fff1d9);
          color: var(--muted-foreground, #805214);
        }
        .ttrenew .renewline {
          margin: 24px 0;
          padding: 16px;
          gap: 14px;
          border-radius: var(--radius, 13px);
          background: var(--muted, #f5f7fa);
        }
        .ttrenew .renewline b {
          display: block;
          font-size: 16px;
        }
        .ttrenew .renewline small {
          font-size: 13px;
          color: var(--muted-foreground, #566479);
        }
        .ttrenew .renewline svg {
          flex: none;
          color: var(--muted-foreground, #4c5d7a);
        }
        .ttrenew .renewbody strong {
          font-size: 21px;
          font-weight: 600;
          letter-spacing: -0.7px;
          display: block;
          margin-bottom: 6px;
        }
        .ttrenew .renewsummary {
          color: var(--muted-foreground, #4c5971);
          font-weight: 420;
        }
        .ttrenew .renewactions {
          border-top: 1px solid var(--border, #e7eaf0);
          justify-content: flex-end;
          padding: 17px clamp(18px, 5cqw, 32px);
          flex-wrap: wrap;
        }
        .ttrenew button {
          font: inherit;
          cursor: pointer;
          justify-content: center;
          padding: 11px 15px;
          color: var(--foreground, #1b263b);
          background: var(--card, white);
          border: 1px solid var(--border, #d2d9e4);
          border-radius: var(--radius, 10px);
        }
        .ttrenew button:hover {
          background: var(--muted, #edf1f7);
        }
        .ttrenew button.danger {
          background: var(--primary, #b9332b);
          color: var(--primary-foreground, white);
          border-color: #b9332b;
        }
        .ttrenew button:disabled {
          opacity: 0.6;
          cursor: wait;
        }
        .ttrenew [role="alert"] {
          color: var(--foreground, #952220);
          margin-top: 12px;
        }
        @container (max-width:435px) {
          .ttrenew .renewactions button {
            width: 100%;
          }
          .ttrenew .renewtop {
            gap: 10px;
          }
          .ttrenew .renewmarker {
            margin: 0;
          }
          .ttrenew .renewline {
            margin: 16px 0;
          }
          .ttrenew .renewtop b {
            font-size: 17px;
          }
        }

.ttrenew :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttrenew,.ttrenew *,.ttrenew *::before,.ttrenew *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="renewbody">
        <div className="renewtop">
          <Boxes className="planicon" size={50} />
          <div>
            <b>{plan} plan</b>
            <small>{amount}</small>
          </div>
          <span className="renewmarker" data-active={active}>
            {active ? (
              <>
                <Check size={14} />
                Active
              </>
            ) : (
              "Ending soon"
            )}
          </span>
        </div>
        <div aria-live="polite">
          <div className="renewline">
            <CalendarDays size={23} />
            <div>
              <small>{active ? "Next renewal" : "Access through"}</small>
              <b>{renewalDate}</b>
            </div>
          </div>
          <strong>
            {review
              ? "Stop renewal?"
              : !active
                ? "Renewal cancelled"
                : resumed
                  ? "Renewal restored"
                  : "Manage subscription"}
          </strong>
          <div className="renewsummary">
            {review
              ? "You’ll keep access through " +
                renewalDate +
                ". " +
                cancellationTerms
              : !active
                ? "There are no further payments. You can restore renewal before your access ends."
                : "Your plan renews automatically. Cancelling stops the next payment."}
          </div>
        </div>
        {error && (
          <div role="alert">
            We couldn’t verify this change. Check the subscription before
            retrying.
          </div>
        )}
      </div>
      <div className="renewactions">
        {review && (
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              fail(false);
              ask(false);
            }}
          >
            Keep subscription
          </button>
        )}
        <button
          type="button"
          className={review ? "danger" : ""}
          disabled={busy}
          onClick={() => {
            if (review || !active) void commit();
            else ask(true);
          }}
        >
          {!active && <RotateCcw size={16} />}
          {busy
            ? "Checking…"
            : review
              ? "Confirm cancellation"
              : active
                ? "Cancel plan"
                : "Undo cancellation"}
        </button>
      </div>
    </div>
  );
}
