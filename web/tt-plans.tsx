"use client";
import { useRef, useState } from "react";
import { Check, CheckCircle2, Box, Boxes, RotateCcw } from "lucide-react";

type Term = "monthly" | "annual";
export type Tier = {
  id: string;
  name: string;
  benefit: string;
  monthly: number;
  annual: number;
};
const sample: Tier[] = [
  {
    id: "solo",
    name: "Solo",
    benefit: "Personal projects · 1 seat",
    monthly: 600,
    annual: 6000,
  },
  {
    id: "studio",
    name: "Studio",
    benefit: "Shared projects · 5 seats",
    monthly: 1500,
    annual: 15000,
  },
];
const money = (cents: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: cents % 100 ? 2 : 0,
  }).format(cents / 100);
type Quote = { tier: Tier; term: Term };
type Props = {
  // All amounts are USD cents. Re-price on your server and resolve only after payment is verified.
  tiers?: Tier[];
  defaultTier?: string;
  onUpgrade?: (id: string, term: Term, expectedCents: number) => Promise<void>;
};
export default function Plans({
  tiers = sample,
  defaultTier = "studio",
  onUpgrade,
}: Props) {
  const [choice, pick] = useState(defaultTier),
    [term, change] = useState<Term>("monthly"),
    [quote, review] = useState<Quote | null>(null),
    [status, set] = useState<"idle" | "pending" | "done" | "failed">("idle");
  const lock = useRef(false);
  const current = tiers.find((x) => x.id === choice);
  const plan = quote?.tier ?? current ?? tiers[0];
  if (!plan) return <div role="status">Plans are unavailable.</div>;
  const period = term === "annual" ? "year" : "month";
  const price = plan[term],
    changed =
      !!quote &&
      (!current ||
        current[term] !== price ||
        current.name !== plan.name ||
        current.benefit !== plan.benefit);
  const busy = status === "pending",
    done = status === "done";
  function edit() {
    review(null);
    set("idle");
  }
  async function confirm() {
    if (!quote || changed || lock.current) return;
    lock.current = true;
    set("pending");
    try {
      await onUpgrade?.(plan.id, term, price);
      set("done");
    } catch {
      set("failed");
    } finally {
      lock.current = false;
    }
  }
  return (
    <div className="ttplans">
      <style>{`
        .ttplans {
          container-type: inline-size;
          font: 500 14px/1.5 var(--font-sans, system-ui);
          color: var(--card-foreground, #181c26);
          background: var(--card, white);
          border: 1px solid var(--border, #e2e4e9);
          border-radius: var(--radius, 20px);
          box-shadow: 0 8px 30px #1724430d;
          text-align: left;
          overflow-wrap: anywhere;
        }
        .ttplans * {
          box-sizing: border-box;
        }
        .ttplans .planbody {
          padding: clamp(16px, 4cqw, 32px);
        }
        .ttplans .planhead,
        .ttplans .plantoggle,
        .ttplans .planline,
        .ttplans .plantier,
        .ttplans .planreview,
        .ttplans .plancta {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .ttplans .planhead,
        .ttplans .planline,
        .ttplans .planreview {
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .ttplans .planhead strong {
          font-size: clamp(22px, 4cqw, 28px);
          letter-spacing: -0.04em;
          font-weight: 620;
        }
        .ttplans button {
          cursor: pointer;
          color: inherit;
          background: var(--card, white);
          border: 0;
          padding: 10px 14px;
          border-radius: var(--radius, 10px);
          font: inherit;
        }
        .ttplans button:disabled {
          cursor: default;
          opacity: 0.6;
        }
        .ttplans .plantoggle {
          padding: 4px;
          background: var(--muted, #f2f3f6);
          border-radius: var(--radius, 12px);
          gap: 2px;
        }
        .ttplans .plantoggle button {
          padding: 7px 14px;
          font-size: 13px;
          color: var(--muted-foreground, #565e70);
          background: transparent;
        }
        .ttplans .plantoggle button[aria-pressed="true"] {
          background: var(--card, white);
          color: var(--foreground, #1b2234);
          box-shadow: 0 1px 4px #26335120;
        }
        .ttplans .plangrid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(230px, 100%), 1fr));
          gap: 14px;
          margin: 22px 0;
        }
        .ttplans button.planoption {
          position: relative;
          display: block;
          width: 100%;
          text-align: left;
          padding: 20px;
          border: 1px solid var(--border, #dfe3eb);
          border-radius: var(--radius, 16px);
          isolation: isolate;
          overflow: hidden;
        }
        .ttplans .planoption:hover {
          border-color: #9aa9dc;
        }
        .ttplans .planoption[aria-pressed="true"] {
          background: linear-gradient(130deg, #f7faff, #edf1ff);
          border-color: #315cf9;
          box-shadow: inset 0 0 0 0.5px #315cf9;
        }
        .ttplans .planoption[aria-pressed="true"]:after {
          content: "";
          position: absolute;
          inset: 20% -45% -85% 27%;
          background: repeating-radial-gradient(
            ellipse at center,
            #4e67d940 0 1px,
            transparent 1.5px 6px
          );
          transform: rotate(-42deg);
          z-index: -1;
          mask-image: linear-gradient(95deg, transparent 10%, black 56%);
        }
        .ttplans .plantier {
          font-size: 18px;
          font-weight: 620;
          letter-spacing: -0.03em;
        }
        .ttplans .plantier i {
          border: 1px solid var(--border, #c8cfdd);
          width: 21px;
          height: 21px;
          border-radius: 50%;
          display: grid;
          place-items: center;
          margin-left: auto;
          flex: none;
        }
        .ttplans .planoption[aria-pressed="true"] i {
          background: var(--primary, #254bea);
          color: var(--primary-foreground, white);
          border-color: transparent;
        }
        .ttplans small {
          display: block;
          color: var(--muted-foreground, #565f71);
          font-size: 13px;
          font-weight: 430;
          margin: 6px 0;
        }
        .ttplans .planprice {
          display: block;
          margin-top: 22px;
        }
        .ttplans .planprice b {
          font-size: 32px;
          letter-spacing: -1.5px;
          font-weight: 600;
        }
        .ttplans .discount {
          display: block;
          color: var(--foreground, #1d5c48);
          font-size: 12px;
        }
        .ttplans .planreview {
          border-top: 1px solid var(--border, #e8eaf0);
          padding-top: 16px;
        }
        .ttplans .plancta {
          justify-content: center;
          background: #182139;
          color: #fff;
          min-height: 44px;
          padding: 10px 19px;
        }
        .ttplans .plancta:hover {
          background: #2843ad;
        }
        .ttplans .planquote {
          margin: 20px 0;
          background: var(--muted, #f6f8fb);
          padding: 18px;
          border-radius: var(--radius, 13px);
        }
        .ttplans .planline b {
          font-size: 20px;
        }
        .ttplans [role="alert"] {
          color: var(--foreground, #962a17);
          margin-bottom: 14px;
        }
        .ttplans .planconfirmed {
          display: grid;
          justify-items: center;
          text-align: center;
          gap: 10px;
          padding: 24px;
        }
        .ttplans .planconfirmed strong {
          font-size: 24px;
          letter-spacing: -0.04em;
        }
        @container (max-width:530px) {
          .ttplans .plantoggle,
          .ttplans .plantoggle button,
          .ttplans .plancta {
            width: 100%;
          }
          .ttplans .plangrid {
            grid-template-columns: 1fr;
            gap: 10px;
            margin: 14px 0;
          }
          .ttplans button.planoption {
            padding: 13px 16px;
          }
          .ttplans .planprice {
            margin-top: 4px;
          }
          .ttplans .planprice b {
            font-size: 26px;
          }
          .ttplans .planreview {
            justify-content: center;
            text-align: center;
          }
          .ttplans .planhead {
            gap: 14px;
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          .ttplans .planoption {
            transition:
              box-shadow 0.2s,
              border-color 0.2s;
          }
        }

.ttplans :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttplans,.ttplans *,.ttplans *::before,.ttplans *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="planbody">
        {done ? (
          <div className="planconfirmed" role="status">
            <CheckCircle2 size={36} color="#225bc2" />
            <strong>
              {onUpgrade ? "Plan updated" : "Plan preview updated"}
            </strong>
            {plan.name} · {money(price)} per {period}
            {!onUpgrade && <small>No charge was made.</small>}
            <button type="button" className="plancta" onClick={edit}>
              <RotateCcw size={15} />
              Start again
            </button>
          </div>
        ) : (
          <>
            <div className="planhead">
              <strong>{quote ? "Review your plan" : "Choose a plan"}</strong>
              {!quote && (
                <div
                  role="group"
                  aria-label="Billing cycle"
                  className="plantoggle"
                >
                  {(["monthly", "annual"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={term === t}
                      onClick={() => change(t)}
                    >
                      {t === "annual" ? "Annual" : "Monthly"}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {quote ? (
              <div className="planquote">
                <div className="planline">
                  <b>{plan.name}</b>
                  <span>
                    {money(price)} / {period}
                  </span>
                </div>
                <small>{plan.benefit}</small>
                <div className="planline">
                  <span>Due today</span>
                  <b>{money(price)}</b>
                </div>
                <small>
                  Renews at {money(price)} every {period} until cancelled.
                </small>
              </div>
            ) : (
              <div className="plangrid">
                {tiers.map((tier, i) => {
                  const Icon = i ? Boxes : Box,
                    selected = tier.id === plan.id,
                    savings = tier.monthly * 12 - tier.annual;
                  return (
                    <button
                      type="button"
                      key={tier.id}
                      className="planoption"
                      aria-pressed={selected}
                      onClick={() => pick(tier.id)}
                    >
                      <span className="plantier">
                        <Icon size={21} />
                        {tier.name}
                        <i>{selected && <Check size={15} />}</i>
                      </span>
                      <small>{tier.benefit}</small>
                      <span className="planprice">
                        <b>{money(tier[term])}</b> / {period}
                      </span>
                      {term === "annual" && savings > 0 && (
                        <span className="discount">
                          Save {money(savings)} a year
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
            {changed ? (
              <div role="alert">
                The plan changed. Review the updated price before continuing.
              </div>
            ) : (
              status === "failed" && (
                <div role="alert">
                  We couldn’t confirm the upgrade. Check your account before
                  retrying.
                </div>
              )
            )}
            <div className="planreview">
              {quote ? (
                <button type="button" disabled={busy} onClick={edit}>
                  Edit plan
                </button>
              ) : (
                <div aria-live="polite">
                  <b>
                    {plan.name} · {money(price)} due today
                  </b>
                  <small>Renews every {period} until cancelled.</small>
                </div>
              )}
              <button
                className="plancta"
                type="button"
                disabled={busy || changed}
                onClick={() => {
                  if (quote) void confirm();
                  else {
                    pick(plan.id);
                    review({ tier: { ...plan }, term });
                  }
                }}
              >
                {busy
                  ? "Confirming…"
                  : quote
                    ? onUpgrade
                      ? "Confirm upgrade"
                      : "Confirm demo upgrade"
                    : "Review plan"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
