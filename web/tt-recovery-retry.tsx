"use client";
import { useState, useRef, useEffect } from "react";
import {
  ReceiptText,
  ArrowLeft,
  Check,
  Clock3,
  ShieldCheck,
  CircleAlert,
  RotateCcw,
} from "lucide-react";
type Method = { id: string; brand: string; last4: string; expired?: boolean };
type Result = "paid" | "pending" | "declined";
type Invoice = { id: string; plan: string; amount: string; period: string };
type Props = {
  start?: number;
  invoice?: Invoice;
  methods?: Method[];
  onRetry?: (invoiceId: string, methodId: string) => Promise<Result>;
  onStatus?: (invoiceId: string) => Promise<Result>;
  onReceipt?: (invoiceId: string) => void;
};
const sample = {
  id: "INV-2048",
  plan: "Studio Plus",
  amount: "$48.00",
  period: "1–31 May",
};
const cards: Method[] = [
  { id: "a", brand: "Visa", last4: "9142", expired: true },
  { id: "b", brand: "Mastercard", last4: "0628" },
  { id: "c", brand: "Visa", last4: "7791" },
];
// Remount with key={invoice.id}. Reconcile unresolved attempts on the server before allowing another charge.
export default function Recovery({
  start = 2,
  invoice = sample,
  methods = cards,
  onRetry,
  onStatus,
  onReceipt,
}: Props) {
  const [step, setStep] = useState(start),
    [selected, select] = useState(
      start >= 2 ? methods.find((m) => !m.expired)?.id : "",
    ),
    [pending, setPending] = useState(false),
    [busy, setBusy] = useState(false),
    [error, fail] = useState(""),
    [receipt, open] = useState(false);
  const lock = useRef(false),
    focus = useRef(false),
    title = useRef<HTMLHeadingElement>(null);
  const method = methods.find((m) => m.id === selected && !m.expired);
  const move = (n: number) => {
    focus.current = true;
    fail("");
    setStep(n);
  };
  useEffect(() => {
    if (focus.current) {
      title.current?.focus({ preventScroll: true });
      focus.current = false;
    }
  }, [step, pending]);
  async function run() {
    if (lock.current || (!pending && !method)) return;
    if ((onRetry || onStatus) && !(onRetry && onStatus)) {
      fail("Connect payment and status checks before continuing.");
      return;
    }
    lock.current = true;
    setBusy(true);
    fail("");
    let status: Result = "pending";
    try {
      status =
        onRetry && onStatus
          ? pending
            ? await onStatus(invoice.id)
            : await onRetry(invoice.id, method!.id)
          : await new Promise<Result>((resolve) =>
              setTimeout(() => resolve(pending ? "paid" : "pending"), 650),
            );
    } catch {
      fail(
        "Connection interrupted. Check the existing payment before trying again.",
      );
    } finally {
      lock.current = false;
      setBusy(false);
    }
    focus.current = true;
    if (status === "paid") {
      setPending(false);
      move(3);
    } else if (status === "declined") {
      setPending(false);
      move(1);
      select("");
      fail("Payment declined. Choose another card.");
    } else {
      setPending(true);
      if (pending) fail("Still waiting for confirmation. Check again shortly.");
    }
  }
  const Icon =
    step === 3
      ? Check
      : pending
        ? Clock3
        : step === 0
          ? CircleAlert
          : ReceiptText;
  return (
    <section className="ttRecovery" aria-label="Invoice recovery">
      <style>{`
 .ttRecovery{box-sizing:border-box;container-type:inline-size;width:100%;max-width:760px;margin:auto;border-radius:calc(var(--radius,14px) + 8px);border:1px solid var(--border,#dedfe4);background:var(--card,#fff);color:var(--card-foreground,#181922);font:inherit;text-align:left;overflow-wrap:anywhere;box-shadow:0 12px 32px #172d5310}
 .ttRecovery *{box-sizing:border-box}
 .ttRecovery .rrgrid{display:grid;gap:18px;padding:clamp(14px,5cqw,30px)}
 @container (min-width:560px){.ttRecovery .rrgrid{grid-template-columns:2fr 3fr;gap:30px}.ttRecovery .rrbill{align-self:start}}
 .ttRecovery .rrbill{padding:20px;border-radius:var(--radius,14px);background:radial-gradient(ellipse at 100% 0%,#65cacc66,transparent 65%),repeating-radial-gradient(ellipse at 120% 130%,transparent 0 8px,#ffffff17 9px 10px),#103b43;color:white;display:grid;gap:6px}
 .ttRecovery .rrrow{display:flex;align-items:center;gap:8px;justify-content:space-between;flex-wrap:wrap}
 .ttRecovery .rrbill small{color:#fff;text-align:left;opacity:1}.ttRecovery small{font-size:12px;line-height:1.5}
 .ttRecovery strong{font-size:clamp(27px,9cqw,37px);letter-spacing:-.04em;font-weight:600;line-height:1.25}
 .ttRecovery .rrbody{display:grid;align-content:start;gap:14px;min-width:0}
 .ttRecovery h3{font:inherit;font-size:23px;font-weight:650;line-height:1.15;letter-spacing:-.035em;margin:0}
 .ttRecovery p{font-size:14px;line-height:1.5;color:var(--muted-foreground,#565963);margin:0}
 .ttRecovery button,.ttRecovery label{display:flex;align-items:center;justify-content:center;gap:9px;min-height:44px;padding:10px 12px;font:inherit;font-size:14px;font-weight:550;cursor:pointer;border-radius:var(--radius,12px);border:1px solid var(--border,#d5d6dc);color:inherit;background:transparent;width:100%;transition:transform .18s}
 .ttRecovery button.rrgo{background:var(--primary,#17191f);color:var(--primary-foreground,white);border-color:transparent}
 .ttRecovery label{justify-content:flex-start}.ttRecovery label:has(:checked){outline:2px solid var(--primary,#155e57);outline-offset:-2px}
 .ttRecovery input{accent-color:var(--primary,#155e57);margin:0}
 .ttRecovery fieldset{display:grid;gap:8px;padding:0;border:none;min-width:0;margin:0}
 .ttRecovery button:disabled,.ttRecovery label:has(:disabled){opacity:.55;cursor:default}
 .ttRecovery .rrstatus{font-size:13px;display:flex;align-items:center;gap:7px;font-weight:600}
 .ttRecovery .rrline{border-top:1px dashed var(--border,#ddd);padding-top:12px;font-size:14px}
 @media(prefers-reduced-motion:no-preference){.ttRecovery button:enabled:active{transform:scale(.98)}.ttRecovery .rrbody{animation:rrEnter .28s ease-out}@keyframes rrEnter{from{opacity:0;transform:translateY(5px)}}}
 `}</style>
      <div className="rrgrid">
        <div className="rrbill">
          <div className="rrrow">
            <ReceiptText size={22} />
            <small>{invoice.id}</small>
          </div>
          <small>
            {invoice.plan} · {invoice.period}
          </small>
          <strong>{invoice.amount}</strong>
          <small>
            {step === 3
              ? "Paid in full"
              : pending
                ? "Awaiting confirmation"
                : "Balance due"}
          </small>
        </div>
        <div className="rrbody" key={step + String(pending)}>
          <div className="rrstatus">
            <Icon size={17} />
            {
              [
                "Payment failed",
                "Payment method",
                pending ? "Processing" : "Review payment",
                "Payment received",
              ][step]
            }
          </div>
          <h3 ref={title} tabIndex={-1}>
            {
              [
                "Your card expired",
                "Choose a card",
                pending ? "Did it go through?" : "Retry this invoice?",
                "Service restored",
              ][step]
            }
          </h3>
          {step === 0 && (
            <>
              <p>
                We couldn’t renew {invoice.plan}. Your work is saved. Choose
                another card to restore access.
              </p>
              <button className="rrgo" onClick={() => move(1)}>
                Change payment method
              </button>
            </>
          )}
          {step === 1 && (
            <>
              <fieldset aria-label="Saved cards">
                {methods.map((m) => (
                  <label key={m.id}>
                    <input
                      type="radio"
                      disabled={m.expired}
                      checked={selected === m.id}
                      onChange={() => {
                        select(m.id);
                        fail("");
                      }}
                    />
                    {m.brand} ·· {m.last4} {m.expired && "· Expired"}
                  </label>
                ))}
              </fieldset>
              <p>This choice applies only to this invoice.</p>
              <button
                className="rrgo"
                disabled={!method}
                onClick={() => move(2)}
              >
                Review payment
              </button>
            </>
          )}
          {step === 2 && (
            <>
              <p>
                {pending
                  ? "Your bank hasn’t confirmed the payment. Checking the status won’t charge you again."
                  : "You’re paying the outstanding balance once. Your next billing date stays the same."}
              </p>
              <div className="rrrow rrline">
                <span>
                  {method?.brand} ·· {method?.last4}
                </span>
                <b>{invoice.amount}</b>
              </div>
              <button
                className="rrgo"
                onClick={run}
                disabled={busy || (!pending && !method)}
              >
                {pending ? <RotateCcw size={16} /> : <ShieldCheck size={17} />}
                {busy
                  ? "Checking…"
                  : pending
                    ? "Check payment status"
                    : "Pay " + invoice.amount}
              </button>
            </>
          )}
          {step === 3 && (
            <>
              <p>
                {invoice.plan} is active. There’s nothing left to pay for{" "}
                {invoice.period}.
              </p>
              <button
                className="rrgo"
                onClick={() =>
                  onReceipt ? onReceipt(invoice.id) : open(!receipt)
                }
              >
                {receipt ? "Hide receipt" : "View receipt"}
              </button>
              {receipt && (
                <div className="rrline" role="status">
                  {invoice.id} · {method?.brand} ·· {method?.last4}
                  <br />
                  Paid {invoice.amount} · Balance $0.00
                </div>
              )}
            </>
          )}
          {(step === 1 || step === 2) && !pending && (
            <button disabled={busy} onClick={() => move(step - 1)}>
              <ArrowLeft size={15} />
              Back
            </button>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </section>
  );
}
