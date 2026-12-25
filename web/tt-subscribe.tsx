"use client";
import { useState } from "react";
import { Minus, Plus, Check, RefreshCw } from "lucide-react";
type Box = { bags: number; weeks: number };
export default function Subscribe({
  price = 18,
  blend = "House espresso",
  onConfirm,
}: {
  price?: number;
  blend?: string;
  onConfirm?: (box: Box) => Promise<void>;
}) {
  const [bags, count] = useState(1),
    [weeks, repeat] = useState(2),
    [stage, setStage] = useState<"edit" | "review" | "saving" | "done">("edit"),
    [failed, fail] = useState(false);
  const total = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(price * bags);
  const saving = stage === "saving";
  async function confirm() {
    if (saving) return;
    setStage("saving");
    fail(false);
    try {
      await onConfirm?.({ bags, weeks });
      setStage("done");
    } catch {
      fail(true);
      setStage("review");
    }
  }
  return (
    <div className="ttclub">
      <style>{`
        .ttclub {
          container-type: inline-size;
          color: var(--card-foreground, #352114);
          text-align: left;
          border-radius: var(--radius, 21px);
          overflow: hidden;
          box-shadow: 0 10px 35px #48190010;
          font: 500 14px/1.5 var(--font-sans, system-ui);
          background: var(--card, #fffdfa);
          border: 1px solid var(--border, #eae3dc);
        }
        .ttclub * {
          box-sizing: border-box;
        }
        .ttclub .clubgrid {
          display: grid;
          grid-template-columns: 43% 1fr;
        }
        .ttclub .roastery {
          background:
            radial-gradient(ellipse at 52% 84%, #79361959, transparent 34%),
            linear-gradient(130deg, #f4dfc0, #cd8861);
          display: grid;
          place-items: center;
          min-height: 320px;
          position: relative;
          overflow: hidden;
          isolation: isolate;
        }
        .ttclub .roastery:before {
          content: "";
          position: absolute;
          width: 125%;
          aspect-ratio: 1;
          border: 1px solid #fff6;
          border-radius: 50%;
          box-shadow:
            0 0 0 30px #ffffff10,
            0 0 0 60px #ffffff10;
          z-index: -1;
        }
        .ttclub .bag {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          color: #fff1cf;
          background: linear-gradient(
            91deg,
            #75230b,
            #b83812 8%,
            #ce471a 25%,
            #a62b0c 92%,
            #721905
          );
          padding: 25px 0;
          border-radius: 4px 4px 9px 9px;
          transform: rotate(-9deg);
          width: 150px;
          height: 220px;
          box-shadow:
            10px 16px 18px #491e1644,
            inset 0 2px 2px #ffffff50;
          font: 600 10px var(--font-sans, system-ui);
          letter-spacing: 2px;
        }
        .ttclub .bag:before,
        .ttclub .bag:after {
          content: "";
          position: absolute;
          inset: 5px 0 auto;
          height: 8px;
          background: repeating-linear-gradient(0deg, #34080035 0 1px, #fff2 1px 2px);
        }
        .ttclub .bag:after {
          top: auto;
          bottom: 4px;
        }
        .ttclub .bag b {
          font: italic bold 47px Georgia;
          letter-spacing: -4px;
        }
        .ttclub .bag i {
          width: 72%;
          height: 44px;
          background: repeating-radial-gradient(
            ellipse at center bottom,
            transparent 0 4px,
            #ffdda7 4px 6px
          );
          border-radius: 60px 60px 0 0;
        }
        .ttclub .config {
          padding: clamp(20px, 4cqw, 34px);
          min-width: 0;
          overflow-wrap: anywhere;
        }
        .ttclub .name {
          font: 500 32px/1.1 Georgia;
          letter-spacing: -1.3px;
          margin: 6px 0 10px;
        }
        .ttclub small {
          color: var(--muted-foreground, #80583f);
          font-size: 12px;
          display: block;
        }
        .ttclub .quantity,
        .ttclub .summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin: 20px 0;
        }
        .ttclub .summary {
          border-top: 1px solid var(--border, #eee2d7);
          padding-top: 16px;
        }
        .ttclub .quantity b {
          margin-right: auto;
        }
        .ttclub button,
        .ttclub select {
          font: inherit;
          color: inherit;
          background: var(--card, white);
          border: 1px solid var(--border, #e4d7ca);
          border-radius: var(--radius, 10px);
          cursor: pointer;
          padding: 10px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 7px;
          width: 100%;
          min-height: 42px;
        }
        .ttclub select {
          margin-top: 6px;
        }
        .ttclub .quantity button {
          width: 38px;
          border-radius: 50%;
          min-height: 38px;
        }
        .ttclub button:disabled {
          opacity: 0.45;
          cursor: default;
        }
        .ttclub .buy {
          background: #392215;
          color: white;
          border: 0;
          margin-top: 10px;
          min-height: 46px;
        }
        .ttclub .buy:hover {
          background: #673419;
        }
        .ttclub .review {
          margin: 20px 0;
          line-height: 1.8;
        }
        .ttclub [role="alert"] {
          color: var(--foreground, #a32200);
          padding: 12px 0;
        }
        @container (max-width:570px) {
          .ttclub .clubgrid {
            display: block;
          }
          .ttclub .roastery {
            min-height: 0;
            height: 164px;
          }
          .ttclub .bag {
            transform: scale(0.61) rotate(-9deg);
            margin: -36px 0;
          }
          .ttclub .name {
            font-size: 27px;
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          .ttclub .bag {
            transition: rotate 0.45s;
          }
          .ttclub .roastery:hover .bag {
            rotate: 7deg;
          }
        }

.ttclub :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttclub,.ttclub *,.ttclub *::before,.ttclub *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="clubgrid">
        <div className="roastery" aria-hidden="true">
          <div className="bag">
            <span>COFFEE CLUB</span>
            <b>Onda.</b>
            <i />
            250 G
          </div>
        </div>
        <div className="config">
          <small>Coffee club · Whole bean</small>
          <div className="name" aria-live="polite">
            {stage === "done"
              ? onConfirm
                ? "Subscription saved"
                : "Demo subscription saved"
              : stage === "edit"
                ? blend
                : "Review your box"}
          </div>
          {stage === "edit" ? (
            <>
              <small>Caramel, cacao and toasted almond</small>
              <div className="quantity">
                <b>250 g bags</b>
                <button
                  type="button"
                  aria-label="Fewer bags"
                  disabled={bags === 1}
                  onClick={() => count(bags - 1)}
                >
                  <Minus size={16} />
                </button>
                {bags}
                <button
                  type="button"
                  aria-label="More bags"
                  disabled={bags === 5}
                  onClick={() => count(bags + 1)}
                >
                  <Plus size={16} />
                </button>
              </div>
              <label>
                Delivery frequency
                <select
                  aria-label="Frequency"
                  value={weeks}
                  onChange={(e) => repeat(Number(e.target.value))}
                >
                  {[2, 4, 6].map((n) => (
                    <option value={n} key={n}>
                      Every {n} weeks
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : (
            <div className="review">
              {blend} · {bags} {bags === 1 ? "bag" : "bags"}
              <br />
              {stage === "done" ? total + " every " + weeks + " weeks. " : ""}
              Renews automatically until cancelled.
              {!onConfirm && <small>Preview only. No charge.</small>}
            </div>
          )}
          {stage === "done" ? (
            <button type="button" onClick={() => setStage("edit")}>
              <Check size={16} />
              Start again
            </button>
          ) : (
            <>
              <div className="summary" aria-live="polite">
                <RefreshCw size={16} />
                {stage === "edit"
                  ? bags * 250 + " g total"
                  : "Every " + weeks + " weeks"}
                <b>{total} per box</b>
              </div>
              {stage !== "edit" && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => {
                    fail(false);
                    setStage("edit");
                  }}
                >
                  Edit box
                </button>
              )}
              {failed && (
                <div role="alert">
                  Couldn’t save your box. Check your details and retry.
                </div>
              )}
              <button
                type="button"
                className="buy"
                disabled={saving}
                onClick={() =>
                  stage === "edit" ? setStage("review") : confirm()
                }
              >
                {saving
                  ? "Saving…"
                  : stage === "edit"
                    ? "Review box"
                    : onConfirm
                      ? "Confirm subscription"
                      : "Confirm demo subscription"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
