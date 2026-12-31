"use client";
import { useEffect, useId, useRef, type FormEvent, type ReactNode } from "react";

export const promptGlowStyles = `
@property --tt-turn{syntax:"<angle>";inherits:false;initial-value:0deg}
.ttPrompt{--glow:var(--primary,#2362f6);--sky:#8fc4ff;--soft:#b5e6ff;position:relative;isolation:isolate;border-radius:24px;font:400 16px/1.5 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.012em;color:var(--card-foreground,var(--ink,#15171c));text-align:left}
.ttPrompt:before,.ttPrompt:after{content:"";position:absolute;pointer-events:none;border-radius:inherit;background:conic-gradient(from var(--tt-turn),transparent 0 8%,var(--soft) 20%,var(--sky) 29%,var(--glow) 40%,transparent 54% 60%,var(--sky) 76%,var(--glow) 84%,transparent 95%);opacity:0;transition:opacity .5s}
.ttPrompt:before{inset:-1.5px;z-index:-1}
.ttPrompt:after{--glow:#1c86ff;inset:-5px;z-index:-2;filter:blur(17px)}
.ttPrompt[data-working=true]:before{opacity:1;animation:ttTurn 2.8s linear infinite}
.ttPrompt[data-working=true]:after{opacity:.62;animation:ttTurn 2.8s linear infinite}
.ttPrompt:not([data-working=true]):focus-within:after{opacity:.2}
.ttPromptBox{display:grid;gap:8px;padding:17px 12px 12px 20px;border-radius:inherit;background:var(--card,var(--tile,#fff));box-shadow:0 0 0 1px color-mix(in srgb,currentColor 11%,transparent),0 14px 34px -22px #0b2c5a55;transition:box-shadow .3s}
.ttPrompt[data-working=true] .ttPromptBox{box-shadow:none}
.ttPrompt textarea{all:unset;display:block;box-sizing:border-box;width:100%;min-height:26px;max-height:150px;overflow-y:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;letter-spacing:inherit;color:inherit;resize:none;field-sizing:content}
.ttPrompt textarea::placeholder{color:color-mix(in srgb,currentColor 58%,transparent)}
.ttPromptRow{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}
.ttPromptHint{font-size:13.5px;line-height:1.35;color:color-mix(in srgb,currentColor 66%,transparent)}
.ttPrompt button{all:unset;box-sizing:border-box;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:15px;cursor:pointer;background:var(--glow);color:var(--primary-foreground,#fff);transition:background .25s,opacity .25s,transform .18s}
.ttPrompt button:active{transform:scale(.94)}
.ttPrompt button:disabled{cursor:default;background:color-mix(in srgb,currentColor 9%,transparent);color:inherit;opacity:.5}
.ttPrompt button:focus-visible{outline:2px solid var(--glow);outline-offset:3px}
.ttPrompt button svg{width:18px;height:18px}
@keyframes ttTurn{to{--tt-turn:360deg}}
@media (prefers-reduced-motion:reduce){.ttPrompt:before,.ttPrompt:after{animation:none!important}.ttPrompt button{transition:none}}
`;

export default function PromptGlow({ value, onChange, onSend, onStop, working = false, placeholder = "Ask the agent to do something", hint, label = "Message the agent" }: {
  value: string;
  onChange: (value: string) => void;
  onSend: (value: string) => void;
  onStop?: () => void;
  /** The light travels around the box while this is true. */
  working?: boolean;
  placeholder?: string;
  hint?: ReactNode;
  label?: string;
}) {
  const id = useId();
  const area = useRef<HTMLTextAreaElement>(null);
  const ready = !!value.trim();
  useEffect(() => {
    // Browsers without field-sizing still get a box that grows with the text.
    const el = area.current!;
    if (CSS.supports("field-sizing", "content")) return;
    el.style.height = "auto";
    el.style.height = Math.min(150, el.scrollHeight) + "px";
  }, [value]);
  function submit(event?: FormEvent) {
    event?.preventDefault();
    if (working) onStop?.();
    else if (ready) onSend(value.trim());
  }
  return (
    <form className="ttPrompt" data-working={working} onSubmit={submit}>
      <style>{promptGlowStyles}</style>
      <div className="ttPromptBox">
        <textarea ref={area} rows={1} aria-label={label} aria-describedby={hint ? id : undefined} placeholder={placeholder} value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
            event.preventDefault();
            if (!working) submit();
          }} />
        <div className="ttPromptRow">
          <span className="ttPromptHint" id={id}>{hint}</span>
          <button type="submit" aria-label={working ? "Stop" : "Send"} disabled={working ? !onStop : !ready}>
            {working
              ? <svg viewBox="0 0 18 18" aria-hidden="true"><rect x="4" y="4" width="10" height="10" rx="2.6" fill="currentColor" /></svg>
              : <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 15V3.4M3.8 8.4 9 3.2l5.2 5.2" /></svg>}
          </button>
        </div>
      </div>
    </form>
  );
}
