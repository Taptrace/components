"use client";
import { useState } from "react";
import { Check, CheckCheck, Wallet, Pencil } from "lucide-react";

export type Payee = { id: string; name: string; account: string };
export type TransferSummary = {
  accountName: string;
  recipient: Payee;
  amountCents: number;
  feeCents: number;
  balanceCents: number;
};
const contacts: Payee[] = [
  { id: "maya", name: "Maya Chen", account: "Checking · 2910" },
  { id: "leo", name: "Leo Park", account: "Personal · 6274" },
  { id: "june", name: "June Riley", account: "Savings · 4283" },
];
const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const usd = (cents: number) => formatter.format(cents / 100);
function readCents(raw: string) {
  if (!/^\d{1,12}([.,]\d{1,2})?$/.test(raw)) return 0;
  const [dollars, cents = ""] = raw.split(/[.,]/);
  return Number(dollars) * 100 + Number(cents.padEnd(2, "0"));
}
export default function Transfer({
  recipients = contacts,
  feeCents = 100,
  balanceCents = 74000,
  accountName = "Everyday · 3205",
  onSimulate,
}: {
  recipients?: Payee[];
  feeCents?: number;
  balanceCents?: number;
  accountName?: string;
  onSimulate?: (quote: TransferSummary) => void;
} = {}) {
  const [payee, choose] = useState(recipients[0]?.id),
    [raw, type] = useState("75"),
    [quote, review] = useState<TransferSummary>(),
    [finished, finish] = useState(false);
  const recipient = recipients.find((p) => p.id === payee),
    amountCents = readCents(raw);
  const changed =
    quote &&
    (quote.accountName !== accountName ||
      quote.feeCents !== feeCents ||
      quote.balanceCents !== balanceCents ||
      quote.recipient.id !== recipient?.id ||
      quote.recipient.name !== recipient?.name ||
      quote.recipient.account !== recipient?.account);
  const balance = finished && quote ? quote.balanceCents : balanceCents,
    fee = finished && quote ? quote.feeCents : feeCents;
  const total = amountCents + fee,
    remaining = balance - total;
  const problem = ![balance, fee].every(
    (n) => Number.isSafeInteger(n) && n >= 0,
  )
    ? "Balance unavailable."
    : balance <= fee
      ? "Balance does not cover the fee."
      : !amountCents
        ? "Enter an amount greater than zero with up to two decimals."
        : remaining < 0
          ? "You can send up to " + usd(balance - fee) + " after fees."
          : "";
  const selected = quote?.recipient ?? recipient;
  return (
    <div className="ttsend" role="region" aria-label="Send money">
      <style>{`
.ttsend {
  width: min(100%, 790px);
  container-type: inline-size;
  background: var(--card, white);
  border-radius: var(--radius, 22px);
  border: 1px solid var(--border, #e1e5ee);
  box-shadow: 0 12px 32px #16244c0a;
  overflow: hidden;
  font: 14px/1.45 var(--font-sans, system-ui);
  color: var(--card-foreground, #172034);
  text-align: left;
  letter-spacing: -0.02em;
}
.ttsend * {
  box-sizing: border-box;
  min-width: 0;
  overflow-wrap: anywhere;
}
.ttsend .tsgrid {
  display: grid;
  grid-template-columns: 43% 1fr;
}
.ttsend .tspeople {
  padding: 28px;
  background: var(--muted, #f4f6fa);
}
.ttsend h3 {
  margin: 0;
  font: 620 23px/1.2 var(--font-sans, system-ui);
  letter-spacing: -0.04em;
}
.ttsend .tswallet {
  margin: 17px 0 26px;
  display: flex;
  align-items: center;
  gap: 10px;
}
.ttsend .tswallet > svg {
  color: var(--muted-foreground, #37538d);
  flex: none;
}
.ttsend b,
.ttsend small {
  display: block;
  font-weight: 560;
}
.ttsend small {
  color: var(--muted-foreground, #596579);
  font-size: 12px;
  font-weight: 450;
}
.ttsend button {
  background: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  padding: 0;
  border: 0;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: start;
  text-align: left;
}
.ttsend button:focus-visible,
.ttsend input:focus-visible {
  outline: 3px solid #4277f9;
  outline-offset: 2px;
}
.ttsend .tsrecipient {
  padding: 11px;
  width: 100%;
  border-radius: var(--radius, 13px);
  margin-top: 5px;
  border: 1px solid transparent;
}
.ttsend .tsrecipient[aria-pressed="true"] {
  background: var(--card, white);
  border-color: var(--border, #dee4ef);
  box-shadow: 0 3px 8px #213b630a;
}
.ttsend .tsrecipient svg {
  margin-left: auto;
  color: var(--foreground, #244cbd);
}
.ttsend .tsrecipient:hover {
  background: var(--card, #fff);
}
.ttsend .tsinitials {
  width: 39px;
  height: 39px;
  font-weight: 600;
  border-radius: 50%;
  display: grid;
  place-items: center;
  background: var(--muted, #f5d6c6);
  color: var(--foreground, #803319);
  flex: none;
}
.ttsend .tsrecipient:nth-child(even) .tsinitials {
  background: var(--muted, #c5e7dc);
  color: var(--foreground, #185347);
}
.ttsend .tsrecipient:nth-child(3n) .tsinitials {
  background: var(--muted, #e4dffb);
  color: var(--foreground, #4e4094);
}
.ttsend .tsmoney {
  display: flex;
  flex-direction: column;
  padding: 30px;
  gap: 17px;
}
.ttsend .tsamount {
  display: flex;
  align-items: center;
  gap: 3px;
  font: 550 clamp(28px, 7cqw, 48px)/1.3 var(--font-sans, system-ui);
  letter-spacing: -0.055em;
  border-bottom: 1px solid var(--border, #dce1ed);
  padding: 6px 0 10px;
}
.ttsend input {
  width: 100%;
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  background: none;
  border: none;
  padding: 0;
}
.ttsend .tsamount small {
  background: var(--muted, #eff3fb);
  color: var(--foreground, #2c4574);
  padding: 5px 9px;
  border-radius: var(--radius, 8px);
  letter-spacing: 0;
  font-weight: 600;
  flex: none;
}
.ttsend .tsdetails {
  margin-top: auto;
  font-variant-numeric: tabular-nums;
  display: grid;
  gap: 11px;
}
.ttsend .tsdetails div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  color: var(--muted-foreground, #576277);
}
.ttsend .tsdetails b {
  color: var(--foreground, #13213b);
}
.ttsend .tsdetails div:nth-child(2) {
  border-bottom: 1px dashed var(--border, #dce1ed);
  padding-bottom: 13px;
}
.ttsend .tserror {
  color: var(--foreground, #a13429);
  font-size: 13px;
  margin: 7px 0 0;
}
.ttsend .tsconfirm {
  justify-content: center;
  background: #163065;
  color: white;
  min-height: 47px;
  border-radius: var(--radius, 12px);
  font-weight: 560;
  text-align: center;
  width: 100%;
  padding: 10px;
}
.ttsend .tsconfirm:disabled {
  background: var(--muted, #e8edf5);
  color: var(--muted-foreground, #50617a);
  opacity: 1;
  cursor: default;
}
.ttsend .tsedit {
  font-size: 13px;
  color: var(--foreground, #214cb0);
  min-height: 36px;
}
.ttsend .tsresult {
  display: grid;
  gap: 10px;
  padding-top: 10px;
}
.ttsend .tsresult svg {
  color: var(--muted-foreground, #226f54);
}
.ttsend .tsresult strong {
  font-size: 26px;
  letter-spacing: -0.04em;
}
@media (prefers-reduced-motion: no-preference) {
  .ttsend .tsresult {
    animation: tsrise 0.28s ease-out;
  }
  @keyframes tsrise {
    from {
      transform: translateY(6px);
      opacity: 0.3;
    }
  }
}
@container (max-width:620px) {
  .ttsend .tsgrid {
    display: block;
  }
  .ttsend .tspeople,
  .ttsend .tsmoney {
    padding: 18px;
  }
  .ttsend .tswallet {
    margin: 10px 0 15px;
  }
  .ttsend .tsrecipient {
    padding: 6px;
    margin-top: 2px;
  }
  .ttsend h3 {
    font-size: 20px;
  }
  .ttsend .tsinitials {
    width: 32px;
    height: 32px;
  }
  .ttsend .tsmoney {
    gap: 13px;
  }
}

.ttsend :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttsend,.ttsend *,.ttsend *::before,.ttsend *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="tsgrid">
        <div className="tspeople">
          <h3>Send money</h3>
          <div className="tswallet">
            <Wallet size={20} />
            <div>
              <b>{quote?.accountName ?? accountName}</b>
              <small>
                {Number.isSafeInteger(balance) && balance >= 0
                  ? usd(balance) + " available before transfer"
                  : "Balance unavailable"}
              </small>
            </div>
          </div>
          <small>{quote ? "Recipient" : "Choose a recipient"}</small>
          {!recipients.length && !quote && <p>No recipients available.</p>}
          {(quote ? [quote.recipient] : recipients).map((p) => {
            const content = (
              <>
                <span className="tsinitials" aria-hidden="true">
                  {p.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </span>
                <span>
                  <b>{p.name}</b>
                  <small>{p.account}</small>
                </span>
                {p.id === selected?.id && <Check size={16} />}
              </>
            );
            return quote ? (
              <div
                key={p.id}
                className="tsrecipient"
                style={{ display: "flex", alignItems: "center", gap: 10 }}
              >
                {content}
              </div>
            ) : (
              <button
                key={p.id}
                type="button"
                className="tsrecipient"
                aria-pressed={p.id === payee}
                onClick={() => choose(p.id)}
              >
                {content}
              </button>
            );
          })}
          {quote && !finished && (
            <button
              type="button"
              className="tsedit"
              onClick={() => review(undefined)}
            >
              <Pencil size={14} />
              Edit transfer
            </button>
          )}
        </div>
        <div className="tsmoney">
          {quote ? (
            <div className="tsresult" role="status">
              {finished && <CheckCheck size={26} />}
              <h3>{finished ? "Transfer simulated" : "Check the details"}</h3>
              <strong>{usd(amountCents)}</strong>
              <span>
                To {quote.recipient.name} · {quote.recipient.account}
              </span>
              {finished && <small>No money moved.</small>}
            </div>
          ) : (
            <label>
              Recipient gets
              <div className="tsamount">
                $
                <input
                  aria-label="Amount in USD"
                  inputMode="decimal"
                  value={raw}
                  maxLength={15}
                  aria-invalid={!!problem}
                  onChange={(e) => type(e.target.value)}
                />
                <small>USD</small>
              </div>
            </label>
          )}
          {!finished && (changed || problem) && (
            <div role="alert" className="tserror">
              {changed
                ? "The details changed. Edit and review again."
                : problem}
            </div>
          )}
          {!problem && (!changed || finished) && (
            <div className="tsdetails" aria-live="polite">
              <div>
                Transfer fee<b>{usd(fee)}</b>
              </div>
              <div>
                Total including fee<b>{usd(total)}</b>
              </div>
              <div>
                Balance after transfer<b>{usd(remaining)}</b>
              </div>
            </div>
          )}
          <button
            type="button"
            className="tsconfirm"
            disabled={!finished && (!recipient || !!problem || !!changed)}
            onClick={() => {
              if (finished) {
                finish(false);
                review(undefined);
                return;
              }
              if (quote) {
                finish(true);
                onSimulate?.(quote);
              } else if (recipient)
                review({
                  accountName,
                  recipient: { ...recipient },
                  amountCents,
                  feeCents,
                  balanceCents,
                });
            }}
          >
            {finished
              ? "Start again"
              : quote
                ? "Confirm demo transfer"
                : "Review transfer"}
          </button>
        </div>
      </div>
    </div>
  );
}
