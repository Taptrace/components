"use client";
import { useState, useRef, useEffect } from "react";
export const reasons = ["Too small", "Too large", "Damaged"] as const;
export const options = [
  { id: "moss", name: "Moss", size: "M", cost: 72, color: "#576950" },
  { id: "sand", name: "Sand", size: "L", cost: 84, color: "#c5935e" },
  { id: "ink", name: "Ink", size: "XL", cost: 64, color: "#263049" },
];
export type ExchangeRequest = { reason: string; notes: string; sku: string };
export type ExchangeResult = { label: string } | { soldOut: true };
export type ExchangeProps = {
  start?: number;
  onExchange?: (request: ExchangeRequest) => Promise<ExchangeResult>;
};
export function useExchange({ start = 0, onExchange }: ExchangeProps) {
  const [step, set] = useState(start),
    [reason, why] = useState(start ? "Too small" : ""),
    [notes, write] = useState(""),
    [sku, pick] = useState(start > 1 ? "sand" : ""),
    [unavailable, block] = useState<string[]>([]),
    [busy, wait] = useState(false),
    [error, fail] = useState(""),
    [simulate, toggle] = useState(false),
    [label, issue] = useState(start === 3 ? "EX-2847" : "");
  const mutex = useRef(false);
  const item = options.find((o) => o.id === sku);
  const delta = (item?.cost ?? 72) - 72;
  const amount =
    delta > 0
      ? "Due today · $" + delta
      : delta < 0
        ? "Refund · $" + -delta
        : "Even exchange · $0";
  const ready =
    !busy &&
    step < 3 &&
    (step === 0
      ? !!reason && (reason !== "Damaged" || !!notes.trim())
      : !!item && !unavailable.includes(sku));
  const action = [
    "Choose replacement",
    "Review exchange",
    "Confirm exchange",
    "",
  ][step];
  const title = [
    "What went wrong?",
    "Pick a replacement",
    "Review the difference",
    "Return instructions",
  ][step];
  async function next() {
    if (!ready || mutex.current) return;
    fail("");
    if (step < 2) {
      set(step + 1);
      return;
    }
    mutex.current = true;
    wait(true);
    try {
      const res = onExchange
        ? await onExchange({ reason, notes: notes.trim(), sku })
        : await new Promise<ExchangeResult>((r) =>
            setTimeout(
              () => r(simulate ? { soldOut: true } : { label: "EX-2847" }),
              450,
            ),
          );
      if ("soldOut" in res) {
        block((v) => [...v, sku]);
        toggle(false);
        pick("");
        set(1);
        fail(item?.name + " sold out. Choose again. No exchange was made.");
      } else if (res.label.trim()) {
        issue(res.label);
        set(3);
      } else throw Error();
    } catch {
      fail("Couldn’t verify the exchange. Check the order before retrying.");
    } finally {
      mutex.current = false;
      wait(false);
    }
  }
  function back() {
    if (!busy && step > 0 && step < 3) {
      fail("");
      set(step - 1);
    }
  }
  return {
    step,
    reason,
    why,
    notes,
    write,
    sku,
    pick,
    unavailable,
    busy,
    error,
    simulate,
    toggle,
    label,
    item,
    amount,
    ready,
    action,
    title,
    next,
    back,
  };
}

import { ArrowLeft, Check, PackageCheck } from "lucide-react";
export default function Exchange({ start = 0, onExchange }: ExchangeProps) {
  const x = useExchange({ start, onExchange });
  const title = useRef<HTMLHeadingElement>(null),
    prev = useRef(x.step);
  useEffect(() => {
    if (prev.current !== x.step) title.current?.focus();
    prev.current = x.step;
  }, [x.step]);
  return (
    <section className="exShop" aria-label="Exchange a sweater">
      <style>{`
 .exShop{width:100%;max-width:790px;container-type:inline-size;background:var(--card,#fff);color:var(--card-foreground,#202220);border:1px solid var(--border,#e1e0db);border-radius:calc(var(--radius,14px) + 8px);overflow:hidden;overflow-wrap:anywhere;text-align:left;margin:auto}
 .exShop *{box-sizing:border-box}
 .exShop .exGrid{display:grid}.exShop .exBody,.exShop .exHero{padding:clamp(16px,5cqw,28px);display:grid;gap:13px;align-content:start}
 .exShop .exHero{grid-template-columns:86px 1fr;background:linear-gradient(145deg,#f7f1e9,#e8e1d7);color:#292d26;align-items:center;font-size:13px}
 .exShop .exHero svg{width:100%;height:auto;filter:drop-shadow(1px 6px 5px #211e1833)}
 .exShop .exHero b{display:block;margin:6px 0;text-align:left;font:500 22px/1.12 Georgia,serif}
 .exShop .exRow{display:flex;gap:9px;align-items:center;font-size:14px;flex-wrap:wrap}
 .exShop .exCap{font-size:12px;letter-spacing:.08em;text-transform:uppercase}
 .exShop h3{font-size:21px;margin:0;text-align:left;line-height:1.2}
 .exShop .exInfo{font-size:14px;text-align:left;margin:0;line-height:1.5}
 .exShop button,.exShop textarea{font:inherit;font-size:14px;color:inherit;background:transparent;min-height:46px;border-radius:var(--radius,12px);border:1px solid var(--border,#dbdcd8);padding:12px;display:flex;align-items:center;gap:10px}
 .exShop textarea{width:100%;margin-top:6px;resize:vertical}.exShop button{cursor:pointer}
 .exShop button[aria-pressed=true]{box-shadow:inset 0 0 0 1px currentColor;border-color:currentColor}
 .exShop button:disabled{opacity:.52;cursor:default}
 .exShop button.exNext{flex:1;justify-content:center;background:var(--primary,#20372f);color:var(--primary-foreground,#fff);border-color:transparent;font-weight:600}
 .exShop .exRight{margin-left:auto}.exShop .exPrice{padding:14px 0;border-block:1px dashed var(--border,#dededb);font-size:18px}
 .exShop .exDot{width:18px;height:18px;border-radius:50%}
 @container(min-width:570px){.exShop .exGrid{grid-template-columns:2fr 3fr}.exShop .exHero{grid-template-columns:1fr;align-content:center}.exShop .exHero svg{width:78%;margin:auto}}
 @media(prefers-reduced-motion:no-preference){.exShop .exBody{animation:exUp .24s ease-out}.exShop svg path{transition:fill .35s}@keyframes exUp{from{opacity:.4;transform:translateY(5px)}}}
 `}</style>
      <div className="exGrid">
        <div className="exHero">
          <svg viewBox="0 0 180 155" aria-hidden="true">
            <path
              fill={x.step && x.item ? x.item.color : "#576950"}
              d="M65 9Q90 29 115 9L145 23 175 117 151 127 125 68 128 146 52 146 55 68 29 127 5 117 35 23Z"
            />
            <path
              d="M64 11 Q90 42 116 11 M36 25L55 68M144 25L125 68M52 135H127M9 106L33 116M147 116L171 106"
              stroke="#000"
              strokeOpacity=".18"
              strokeWidth="5"
              fill="none"
            />
            <path
              d="M66 17Q90 48 114 17M53 131H127"
              stroke="#fff"
              opacity=".35"
              fill="none"
            />
          </svg>
          <div>
            {x.step && x.item ? "Replacement" : "Order 2847"}
            <b>Merino crew</b>
            {x.step && x.item
              ? x.item.name + " · " + x.item.size + " · $" + x.item.cost
              : "Moss · S · $72"}
          </div>
        </div>
        <div className="exBody" key={x.step}>
          <span className="exCap">Exchange / {x.step + 1} of 4</span>
          <h3 ref={title} tabIndex={-1}>
            {x.title}
          </h3>
          {x.error && (
            <p className="exInfo" role="alert">
              {x.error}
            </p>
          )}
          {x.step === 0 && (
            <>
              {reasons.map((r) => (
                <button
                  key={r}
                  aria-pressed={x.reason === r}
                  onClick={() => x.why(r)}
                >
                  {r}
                  {x.reason === r && <Check className="exRight" size={16} />}
                </button>
              ))}
              <label className="exInfo">
                Details {x.reason === "Damaged" ? "(required)" : "(optional)"}
                <textarea
                  rows={2}
                  maxLength={200}
                  value={x.notes}
                  onChange={(e) => x.write(e.target.value)}
                />
              </label>
            </>
          )}
          {x.step === 1 &&
            options.map((o) => (
              <button
                key={o.id}
                aria-pressed={x.sku === o.id}
                disabled={x.unavailable.includes(o.id)}
                onClick={() => x.pick(o.id)}
              >
                <span className="exDot" style={{ background: o.color }} />
                {o.name} · {o.size}
                <span className="exRight">
                  {x.unavailable.includes(o.id) ? "Sold out" : "$" + o.cost}
                </span>
              </button>
            ))}
          {x.step >= 2 && (
            <>
              <p className="exInfo">
                Return Moss · S ($72) for {x.item?.name} · {x.item?.size} ($
                {x.item?.cost}).
              </p>
              <b className="exPrice">{x.amount}</b>
            </>
          )}
          {x.step === 2 && !onExchange && (
            <label className="exRow">
              <input
                type="checkbox"
                checked={x.simulate}
                disabled={x.busy}
                onChange={(e) => x.toggle(e.target.checked)}
              />
              Test a stock change
            </label>
          )}
          {x.step === 3 ? (
            <>
              <div className="exRow">
                <PackageCheck />
                {x.label}
              </div>
              <p className="exInfo">
                Pack the original sweater and show this reference at the returns
                desk. Keep your drop-off receipt.
              </p>
            </>
          ) : (
            <div className="exRow">
              {x.step > 0 && (
                <button disabled={x.busy} aria-label="Back" onClick={x.back}>
                  <ArrowLeft size={16} />
                </button>
              )}
              <button className="exNext" disabled={!x.ready} onClick={x.next}>
                {x.busy ? "Checking stock…" : x.action}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
