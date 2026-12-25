"use client";
import { useState } from "react";
import { Minus, Plus, Truck, Undo2 } from "lucide-react";
type Props = {
  product?: string;
  unitCents?: number;
  art?: React.ReactNode;
  onReview?: (
    quantity: number,
  ) => Promise<{ available: boolean; unitCents: number }>;
};
export default function Cart({
  product = "House espresso",
  unitCents = 2400,
  art,
  onReview,
}: Props) {
  const [count, set] = useState(1),
    [last, backup] = useState(1),
    [unit, price] = useState(unitCents),
    [review, open] = useState(false),
    [busy, wait] = useState(false),
    [message, say] = useState("");
  const usd = (n: number) => "$" + (n / 100).toFixed(2);
  function change(q: number) {
    say("");
    set(q);
  }
  async function verify() {
    wait(true);
    say("");
    try {
      const quote = await onReview?.(count);
      if (quote && !quote.available) {
        say("That quantity is no longer available.");
        return;
      }
      if (quote && unit !== quote.unitCents) {
        price(quote.unitCents);
        say("The price changed. Check the new total before continuing.");
        return;
      }
      open(true);
    } catch {
      say("Couldn’t check your bag. Try again.");
    } finally {
      wait(false);
    }
  }
  return (
    <div className="ttbag">
      <style>{`
        .ttbag {
          container-type: inline-size;
          font:
            14px/1.5 var(--font-sans, system-ui,
            sans-serif);
          color: var(--card-foreground, #35271f);
          background: var(--card, #fffcf6);
          border: 1px solid var(--border, #ece4d9);
          border-radius: var(--radius, 20px);
          overflow: hidden;
        }
        .ttbag * {
          box-sizing: border-box;
          min-width: 0;
        }
        .ttbag .ttbagInside {
          display: grid;
          grid-template-columns: 42% 1fr;
        }
        .ttbag .ttbagShelf {
          background: linear-gradient(140deg, #f7e4c4, #d2a376);
          display: grid;
          place-items: center;
          position: relative;
          min-height: 310px;
          overflow: hidden;
        }
        .ttbag .ttbagPack {
          position: relative;
          width: 135px;
          height: 197px;
          border: 1px solid #822b10;
          box-shadow:
            10px 13px 17px #4c250b4d,
            inset 4px 0 12px #ffcc8a4d,
            inset -8px 0 8px #38120955;
          background: linear-gradient(110deg, #bf401a, #902d10);
          color: #fff1d4;
          transform: rotate(-9deg);
          padding: 28px 10px;
          overflow: hidden;
          transition: transform 0.32s;
        }
        .ttbag .ttbagShelf:hover .ttbagPack {
          transform: rotate(-4deg) scale(1.04);
        }
        .ttbag .ttbagPack strong {
          font:
            italic 45px/0.98 Georgia,
            serif;
          letter-spacing: -4px;
          display: block;
        }
        .ttbag .ttbagPack small {
          color: #fff1d4;
          display: block;
          margin: 9px 0;
          font-size: 10px;
          letter-spacing: 1px;
          text-transform: uppercase;
        }
        .ttbag .ttbagPack:before {
          content: "";
          position: absolute;
          top: 5px;
          inset-inline: 0;
          height: 8px;
          background: repeating-linear-gradient(#5a1b0d66 0 1px, transparent 1px 2px);
        }
        .ttbag .ttbagPack:after {
          content: "";
          position: absolute;
          inset: 70% -40% -37% -18%;
          background: repeating-radial-gradient(
            ellipse,
            #421b0b 0 4px,
            transparent 5px 10px
          );
          transform: rotate(18deg);
        }
        .ttbag .ttbagOrder {
          padding: 26px;
          align-self: center;
        }
        .ttbag .ttbagOrder strong {
          font:
            normal 28px/1.15 Georgia,
            serif;
          letter-spacing: -1px;
          display: block;
          margin: 10px 0;
        }
        .ttbag .ttbagLine,
        .ttbag .ttbagStep,
        .ttbag button,
        .ttbag .ttbagDelivery {
          display: flex;
          align-items: center;
          gap: 9px;
        }
        .ttbag .ttbagLine {
          justify-content: space-between;
          flex-wrap: wrap;
        }
        .ttbag button {
          font: inherit;
          background: none;
          border: 0;
          color: inherit;
          cursor: pointer;
          justify-content: center;
          padding: 0;
          min-height: 36px;
        }
        .ttbag button:disabled {
          opacity: 0.5;
          cursor: default;
        }
        .ttbag button:focus-visible {
          outline: 2px solid #2650d9;
          outline-offset: 2px;
        }
        .ttbag .ttbagStep {
          border: 1px solid var(--border, #dfd5c8);
          border-radius: var(--radius, 30px);
        }
        .ttbag .ttbagStep button {
          width: 36px;
        }
        .ttbag .ttbagStep b {
          font-size: 13px;
        }
        .ttbag .ttbagLine > button {
          text-decoration: underline;
          font-size: 12px;
        }
        .ttbag .ttbagDelivery {
          margin: 16px 0;
          font-size: 13px;
          color: var(--muted-foreground, #65574e);
        }
        .ttbag .ttbagAmount {
          border-top: 1px dashed var(--border, #cfc6bb);
          padding: 14px 0;
          font-size: 16px;
          font-weight: 600;
        }
        .ttbag button.ttbagGoto {
          width: 100%;
          background: var(--primary, #362218);
          color: var(--primary-foreground, #fffaf1);
          border-radius: var(--radius, 30px);
          font-weight: 550;
          min-height: 45px;
        }
        .ttbag [role="alert"] {
          color: var(--foreground, #9b2f15);
        }
        @container (max-width:555px) {
          .ttbag .ttbagInside {
            grid-template-columns: 1fr;
          }
          .ttbag .ttbagShelf {
            min-height: 154px;
            height: 154px;
          }
          .ttbag .ttbagPack {
            scale: 0.65;
          }
          .ttbag .ttbagShelf {
            grid-template-rows: 154px;
          }
          .ttbag .ttbagOrder {
            padding: 18px;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .ttbag .ttbagPack {
            transition: none;
          }
        }

.ttbag :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttbag,.ttbag *,.ttbag *::before,.ttbag *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="ttbagInside">
        <div className="ttbagShelf">
          {art ?? (
            <div className="ttbagPack">
              <strong>Onda.</strong>
              <small>Whole bean</small>
            </div>
          )}
        </div>
        <div className="ttbagOrder">
          {count === 0 ? (
            <>
              <strong>Your bag is empty</strong>
              <button
                type="button"
                className="ttbagGoto"
                onClick={() => change(last)}
              >
                <Undo2 size={17} />
                Undo removal
              </button>
            </>
          ) : (
            <>
              <small>{review ? "Review your order" : "Shopping bag"}</small>
              <strong>{product}</strong>
              <div className="ttbagLine">
                {review ? (
                  <span>
                    {count} × {usd(unit)}
                  </span>
                ) : (
                  <>
                    <div className="ttbagStep">
                      <button
                        type="button"
                        disabled={busy || count === 1}
                        aria-label="Decrease"
                        onClick={() => change(count - 1)}
                      >
                        <Minus size={15} />
                      </button>
                      <b>{count}</b>
                      <button
                        type="button"
                        aria-label="Increase"
                        disabled={busy || count === 10}
                        onClick={() => change(count + 1)}
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => {
                        backup(count);
                        change(0);
                      }}
                    >
                      Remove item
                    </button>
                  </>
                )}
              </div>
              <div className="ttbagDelivery">
                <Truck size={16} />
                Standard delivery included
              </div>
              <div className="ttbagLine ttbagAmount" aria-live="polite">
                Total <span>{usd(count * unit)}</span>
              </div>
              {message && <p role="alert">{message}</p>}
              <button
                type="button"
                className="ttbagGoto"
                disabled={busy}
                onClick={() => (review ? open(false) : verify())}
              >
                {busy ? "Checking…" : review ? "Edit bag" : "Review bag"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
