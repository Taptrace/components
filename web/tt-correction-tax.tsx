"use client";
import { useState, useRef, useEffect } from "react";
import { Search, FileText, ArrowLeft, BookOpenCheck } from "lucide-react";
type Bill = {
  id: string;
  client: string;
  period: string;
  net: number;
  tax: number;
  correctTax: number;
};
const examples: Bill[] = [
  {
    id: "A-208",
    client: "Fern & Co",
    period: "May",
    net: 20000,
    tax: 4000,
    correctTax: 2000,
  },
  {
    id: "A-192",
    client: "South Press",
    period: "April",
    net: 12500,
    tax: 2500,
    correctTax: 0,
  },
];
const usd = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    n / 100,
  );
type Props = {
  start?: number;
  bills?: Bill[];
  onIssue?: (data: {
    invoice: string;
    reference: string;
    credit: number;
  }) => Promise<string>;
};
export default function Corrections({
  start = 1,
  bills = examples,
  onIssue,
}: Props) {
  const [step, move] = useState(start),
    [id, choose] = useState(bills[0]?.id),
    [q, search] = useState(""),
    [ref, edit] = useState(start > 1 ? "REV-218" : ""),
    [busy, wait] = useState(false),
    [note, issue] = useState("CN-104"),
    [error, fail] = useState(false);
  const lock = useRef(false),
    head = useRef<HTMLHeadingElement>(null),
    prior = useRef(step);
  useEffect(() => {
    if (prior.current !== step) head.current?.focus();
    prior.current = step;
  }, [step]);
  const bill = bills.find((b) => b.id === id),
    matches = bills.filter((b) =>
      (b.id + " " + b.client + " " + b.period)
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
    );
  const credit = bill ? bill.tax - bill.correctTax : 0;
  async function confirm() {
    if (!bill || credit <= 0 || lock.current || !ref.trim()) return;
    lock.current = true;
    wait(true);
    fail(false);
    try {
      const n = onIssue
        ? await onIssue({ invoice: id, reference: ref.trim(), credit })
        : "CN-" + bill.id.split("-").pop();
      if (!n) throw Error();
      issue(n);
      move(3);
    } catch {
      fail(true);
    } finally {
      wait(false);
      lock.current = false;
    }
  }
  return (
    <section className="ttNotes" aria-label="Invoice correction">
      <style>{`
.ttNotes{container-type:inline-size;background:var(--card,#fff);color:var(--card-foreground,#202820);max-width:780px;width:100%;margin:auto;border-radius:calc(var(--radius,14px) + 6px);border:1px solid var(--border,#e0e4df);text-align:left;overflow-wrap:anywhere}
.ttNotes *{box-sizing:border-box}
.ttNotes .ngrid{padding:clamp(14px,5cqw,30px);display:grid;gap:20px}
.ttNotes .npaper{background:repeating-linear-gradient(0deg,transparent 0 27px,#1468460b 27px 28px),linear-gradient(140deg,#e7f5df,#f9f8e8);padding:18px 18px 24px;color:#183c2f;border-radius:var(--radius,12px) var(--radius,12px) 0 0;mask:radial-gradient(circle at bottom,transparent 4px,#000 4.5px) bottom/14px 100% repeat-x;display:grid;align-content:start;gap:13px}
.ttNotes .npaper b{font:500 25px/1.15 Georgia,serif;text-align:left}
.ttNotes .nrow{display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:14px;flex-wrap:wrap}
.ttNotes .nnum{font-variant-numeric:tabular-nums;font-size:14px;font-weight:600}
.ttNotes .nbody{display:grid;align-content:start;gap:14px;min-width:0}
.ttNotes h3{margin:0;font-size:21px;line-height:1.25;text-align:left;letter-spacing:-.03em}
.ttNotes .ncopy{font-size:14px;color:var(--muted-foreground,#505c53);text-align:left;line-height:1.5;margin:0}
.ttNotes button,.ttNotes input{border-radius:var(--radius,12px);border:1px solid var(--border,#d8dfd7);padding:12px;background:transparent;color:inherit;min-height:46px;min-width:0;max-width:100%;font:inherit;font-size:14px}
.ttNotes input{display:block;margin-top:7px;width:100%;font-size:16px}
.ttNotes label{font-size:14px;min-width:0}
.ttNotes button{cursor:pointer;display:flex;align-items:center;justify-content:center}
.ttNotes button.nitem{justify-content:space-between;text-align:left;gap:8px}
.ttNotes button.nitem:hover{background:var(--muted,#f0f5ef)}
.ttNotes button.nmain{background:var(--primary,#164b36);color:var(--primary-foreground,#fff);border-color:transparent;flex:1}
.ttNotes button:disabled{opacity:.5;cursor:default}
.ttNotes .ntotal{padding-top:14px;border-top:1px dashed var(--border,#cfd7d0)}
@container(min-width:560px){.ttNotes .ngrid{grid-template-columns:2fr 3fr}.ttNotes .npaper{min-height:230px;align-self:start}}
@media(prefers-reduced-motion:no-preference){.ttNotes .npaper{animation:printNote .35s ease-out}@keyframes printNote{from{transform:translateY(-5px);opacity:.5}}}
`}</style>
      <div className="ngrid">
        <div className="npaper" key={step}>
          <div className="nrow">
            {step === 3 ? <BookOpenCheck /> : <FileText />}
            {step === 0 ? "Ledger" : step === 3 ? note : bill?.id}
          </div>
          <b>{step === 0 ? "Paid invoices" : bill?.client}</b>
          {step === 0 ? (
            <span>{matches.length} matching invoices</span>
          ) : (
            bill && (
              <>
                <div className="nrow">
                  {bill.period} · original
                  <span>{usd(bill.net + bill.tax)}</span>
                </div>
                {step >= 2 && (
                  <div className="nrow">
                    Credit<span>−{usd(credit)}</span>
                  </div>
                )}
              </>
            )
          )}
        </div>
        <div className="nbody">
          <h3 ref={head} tabIndex={-1}>
            {
              [
                "Find a paid invoice",
                "Verify the correction",
                "Compare totals",
                "Credit note issued",
              ][step]
            }
          </h3>
          {step === 0 ? (
            <>
              <label>
                <Search size={14} /> Client, month or number
                <input
                  type="search"
                  value={q}
                  placeholder="Search invoices"
                  onChange={(e) => search(e.target.value)}
                />
              </label>
              {matches.map((b) => (
                <button
                  className="nitem"
                  key={b.id}
                  onClick={() => {
                    if (id !== b.id) edit("");
                    choose(b.id);
                    move(1);
                  }}
                >
                  <span>
                    {b.client}
                    <br />
                    {b.id} · {b.period}
                  </span>
                  <span className="nnum">{usd(b.net + b.tax)}</span>
                </button>
              ))}
              {!matches.length && (
                <p role="status" className="ncopy">
                  No invoices found. Try a shorter name.
                </p>
              )}
            </>
          ) : !bill ? (
            <p role="alert">Invoice unavailable.</p>
          ) : (
            <>
              {step === 1 && (
                <>
                  <p className="ncopy">
                    The approved tax adjustment for {bill.id} changes tax from{" "}
                    {usd(bill.tax)} to {usd(bill.correctTax)}. The original
                    stays on file.
                  </p>
                  <label>
                    Approval reference
                    <input
                      value={ref}
                      maxLength={48}
                      placeholder="e.g. REV-218"
                      onChange={(e) => edit(e.target.value)}
                    />
                  </label>
                </>
              )}
              {step >= 2 && (
                <>
                  <div className="nrow">
                    Subtotal<span>{usd(bill.net)}</span>
                  </div>
                  <div className="nrow">
                    Revised tax<span>{usd(bill.correctTax)}</span>
                  </div>
                  <div className="nrow ntotal">
                    Corrected total<b>{usd(bill.net + bill.correctTax)}</b>
                  </div>
                  <p className="ncopy">
                    {step === 3
                      ? note + " · " + bill.id + " · " + ref
                      : "Apply " +
                        usd(credit) +
                        " to the client’s balance? No cash refund will be sent."}
                  </p>
                </>
              )}
              {step === 3 ? (
                <details>
                  <summary>View adjustment history</summary>
                  <p className="ncopy">
                    {bill.id} paid · {usd(bill.net + bill.tax)}
                    <br />
                    {note} credited · {usd(credit)}
                    <br />
                    Net paid · {usd(bill.net + bill.correctTax)}
                  </p>
                </details>
              ) : (
                <>
                  {error && (
                    <p role="alert">
                      Credit unconfirmed. Check the ledger before retrying.
                    </p>
                  )}
                  <div className="nrow">
                    <button
                      aria-label="Back"
                      disabled={busy}
                      onClick={() => {
                        fail(false);
                        move(step - 1);
                      }}
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button
                      className="nmain"
                      disabled={!ref.trim() || busy || credit <= 0}
                      onClick={() => (step === 1 ? move(2) : confirm())}
                    >
                      {busy
                        ? "Issuing…"
                        : step === 1
                          ? "Preview changes"
                          : "Issue " + usd(credit) + " credit"}
                    </button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
