"use client";
import { useState } from "react";
import { Minus, Plus, Undo2 } from "lucide-react";

export default function Limit({
  cardName = "Personal",
  spent = 320,
  initialLimit = 800,
  onEditing,
  onSave,
}: {
  cardName?: string;
  spent?: number;
  initialLimit?: number;
  onEditing?: (busy: boolean) => void;
  onSave?: (value: number) => Promise<void>;
}) {
  const [limit, set] = useState(initialLimit),
    [draft, move] = useState(initialLimit),
    [previous, undo] = useState<number | null>(null);
  const [status, mark] = useState<
    "ready" | "saving" | "error" | "saved" | "restored"
  >("ready");
  const min = Math.max(50, Math.ceil(spent / 50) * 50),
    max = Math.max(1500, min + 500, initialLimit);
  const percent = (100 * (draft - min)) / (max - min),
    busy = status === "saving";
  async function update(value: number, restore = false) {
    if (busy) return;
    mark("saving");
    onEditing?.(true);
    try {
      await onSave?.(value);
      undo(restore ? null : limit);
      set(value);
      move(value);
      mark(restore ? "restored" : "saved");
    } catch {
      mark("error");
      onEditing?.(draft !== limit);
      return;
    }
    onEditing?.(false);
  }
  function change(value: number) {
    move(Math.min(max, Math.max(min, value)));
    onEditing?.(value !== limit);
    mark("ready");
  }
  return (
    <div className="fdlimit">
      <style>{css}</style>
      <div className="fdlhead">
        <b>Monthly limit</b>
        <span>{cardName}</span>
      </div>
      <div className="fdlreport">
        <small>Available this month</small>
        <strong>${limit - spent}</strong>
        <div className="fdlbars" aria-hidden="true">
          {Array.from({ length: 42 }, (_, i) => (
            <i
              key={i}
              style={{
                background: i < (42 * spent) / limit ? "#1f3330" : "#d6e7df",
              }}
            />
          ))}
        </div>
        <span>
          ${spent} spent of ${limit}
        </span>
      </div>
      <div className="fdlrange">
        <button
          type="button"
          disabled={draft <= min || busy}
          aria-label="Decrease by $50"
          onClick={() => change(draft - 50)}
        >
          <Minus size={16} />
        </button>
        <output>${draft}</output>
        <button
          type="button"
          disabled={draft >= max || busy}
          aria-label="Increase by $50"
          onClick={() => change(draft + 50)}
        >
          <Plus size={16} />
        </button>
      </div>
      <input
        aria-label="Monthly limit"
        type="range"
        min={min}
        max={max}
        step={50}
        value={draft}
        disabled={busy}
        onChange={(e) => change(+e.target.value)}
        style={{ "--amount": percent + "%" } as React.CSSProperties}
      />
      <div className="fdlends">
        <span>${min}</span>
        <span>${max}</span>
      </div>
      {draft !== limit && (
        <button
          type="button"
          className="fdlundo"
          disabled={busy}
          onClick={() => change(limit)}
        >
          Discard edits
        </button>
      )}
      <p role="status">
        {status === "error"
          ? "Couldn’t save. Your limit is unchanged."
          : draft !== limit
            ? "After saving, $" + (draft - spent) + " will be available."
            : status === "restored"
              ? "Previous limit restored."
              : status === "saved"
                ? "Monthly limit saved."
                : "Adjust in $50 increments."}
      </p>
      <button
        type="button"
        className="fdlsave"
        disabled={busy || draft === limit}
        onClick={() => update(draft)}
      >
        {busy ? "Saving…" : "Save limit"}
      </button>
      {previous !== null && (
        <button
          type="button"
          className="fdlundo"
          disabled={busy}
          onClick={() => update(previous, true)}
        >
          <Undo2 size={15} />
          Undo change
        </button>
      )}
    </div>
  );
}
const css = `
.fdlimit{box-sizing:border-box;background:var(--card, white);color:var(--card-foreground, #16181b);font:14px/1.4 var(--font-sans, Inter,system-ui,sans-serif);letter-spacing:-.025em;box-shadow:0 14px 44px -22px #10183030;border:1px solid var(--border, #e2e4e8);border-radius:var(--radius, 21px);text-align:left;margin:auto;max-width:448px;padding:clamp(16px,4%,24px);font-variant-numeric:tabular-nums}
.fdlimit :is(.fdlhead,.fdlrange,.fdlends,.fdlbars,button){display:flex;align-items:center;justify-content:space-between;gap:6px}
.fdlimit .fdlhead{flex-wrap:wrap}
.fdlimit .fdlhead b{font-size:19px;font-weight:590;letter-spacing:-.045em}
.fdlimit .fdlhead span,.fdlimit .fdlends,.fdlimit p{font-size:12px;color:var(--muted-foreground, #666973)}
.fdlimit .fdlreport{background:var(--muted, #f0f6f3);color:var(--foreground, #203a34);padding:18px;border-radius:var(--radius, 14px);margin:19px 0;font-size:13px}
.fdlimit .fdlreport small{font-size:13px}
.fdlimit strong{font-weight:560;font-size:34px;display:block;letter-spacing:-.05em}
.fdlimit .fdlbars{gap:3px;margin:14px 0 9px}
.fdlimit .fdlbars i{height:25px;flex:1;border-radius:2px}
.fdlimit output{font-size:23px;letter-spacing:-.04em;font-weight:570}
.fdlimit button{background:var(--card, white);border:1px solid var(--border, #e3e4e6);border-radius:50%;color:inherit;min-width:40px;min-height:40px;cursor:pointer;justify-content:center;font:550 13px var(--font-sans, system-ui)}
.fdlimit .fdlrange button,.fdlimit button.fdlsave,.fdlimit button.fdlundo{justify-content:center}.fdlimit button:disabled{opacity:.5;cursor:default}
.fdlimit .fdlrange,.fdlimit .fdlends,.fdlimit input[type=range]{user-select:none;-webkit-user-select:none}
.fdlimit input[type=range]{appearance:none;cursor:pointer;width:100%;height:30px;padding:0;border:0;margin:10px 0 0;background:linear-gradient(to right,#222 var(--amount),#e4e7eb var(--amount)) center/100% 5px no-repeat;accent-color:#18191b}
.fdlimit input::-webkit-slider-thumb{appearance:none;background:var(--card, white);border:1px solid var(--border, #ddd);width:23px;height:23px;box-shadow:0 2px 6px #0002;border-radius:50%}
.fdlimit p{text-align:center;margin:14px 0}
.fdlimit .fdlsave,.fdlimit .fdlundo{border-radius:var(--radius, 10px);width:100%;min-height:44px;background:#191a1c;color:white;border:none}
.fdlimit .fdlundo{background:var(--card, white);color:var(--foreground, #252a31)}

.fdlimit :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.fdlimit,.fdlimit *,.fdlimit *::before,.fdlimit *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
