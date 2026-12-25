"use client";
import { useState, useRef, useEffect } from "react";
import {
  Monitor,
  Smartphone,
  Tablet,
  ShieldCheck,
  KeyRound,
  ArrowLeft,
} from "lucide-react";
const devices = [
  { name: "Studio laptop", seen: "This device", Icon: Monitor },
  { name: "Travel phone", seen: "Last active yesterday", Icon: Smartphone },
  { name: "Home tablet", seen: "Active 3 weeks ago", Icon: Tablet },
];
const samples = ["PINE", "LAKE", "DUNE"];
// Prototype only. No real secrets, accounts, session storage or network requests.
export default function DeviceReview({ start = 0 }: { start?: number }) {
  const [step, go] = useState(start),
    [used, consume] = useState<string[]>(start >= 2 ? ["PINE"] : []),
    [code, choose] = useState(""),
    [help, show] = useState(false),
    [error, fail] = useState(""),
    [marked, mark] = useState<number[]>(start === 3 ? [1] : []),
    [revoked, remove] = useState<number[]>(start === 3 ? [1] : []);
  const title = useRef<HTMLHeadingElement>(null),
    prev = useRef(step);
  useEffect(() => {
    if (prev.current !== step) title.current?.focus();
    prev.current = step;
  }, [step]);
  function verify() {
    if (used.includes(code)) {
      fail("Already used. Choose another sample code.");
      return;
    }
    if (!samples.includes(code)) return;
    consume([...used, code]);
    choose("");
    fail("");
    go(2);
  }
  return (
    <section className="ttAccess" aria-label="Lost device practice">
      <style>{`
 .ttAccess{width:100%;max-width:760px;margin:auto;container-type:inline-size;overflow-wrap:anywhere;color:var(--card-foreground,#161e2c);background:var(--card,#fff);border:1px solid var(--border,#dde4eb);border-radius:calc(var(--radius,14px) + 6px);text-align:left}
 .ttAccess *{box-sizing:border-box}
 .ttAccess .acGrid{display:grid;gap:18px;padding:clamp(14px,5cqw,30px)}
 .ttAccess .acArt{display:flex;gap:14px;align-items:center;padding:18px;border-radius:var(--radius,14px);color:#15365c;background:radial-gradient(circle at 80% 10%,#d7f4ff,transparent 60%),repeating-radial-gradient(circle at 0 100%,#e5edff 0 16px,#d5e3ff 17px 18px)}
 .ttAccess .acArt svg{flex:none;padding:10px;background:#ffffffad;box-shadow:0 6px 20px #193c6c17;border-radius:17px}
 .ttAccess .acBody{display:grid;align-content:start;gap:14px}
 .ttAccess h3{font-size:21px;margin:0;text-align:left;line-height:1.18}
 .ttAccess .acDesc{margin:0;text-align:left;font-size:14px;line-height:1.45}
 .ttAccess .acRow,.ttAccess .acDevice{display:flex;gap:10px;align-items:center;font-size:14px}
 .ttAccess .acDevice{min-height:60px;border-bottom:1px solid var(--border,#e4e9f1);padding-bottom:10px}
 .ttAccess .acDevice span{flex:1}.ttAccess small{display:block;color:var(--muted-foreground,#566576);font-size:12px}
 .ttAccess input{width:19px;height:19px;accent-color:var(--primary,#164bc5)}
 .ttAccess button{font:inherit;font-size:14px;cursor:pointer;min-height:46px;background:transparent;color:inherit;border:1px solid var(--border,#dde4eb);border-radius:var(--radius,12px);padding:10px;display:flex;align-items:center;justify-content:center;gap:7px}
 .ttAccess button.acSample{flex:1;min-width:0;padding:5px;font:600 13px monospace}
 .ttAccess button[aria-pressed=true]{box-shadow:inset 0 0 0 2px currentColor}
 .ttAccess button:disabled{opacity:.5;cursor:default}
 .ttAccess button.acGo{flex:1;background:var(--primary,#182f54);color:var(--primary-foreground,white);font-weight:600;border-color:transparent}
 @container(min-width:550px){.ttAccess .acGrid{grid-template-columns:2fr 3fr}.ttAccess .acArt{flex-direction:column;justify-content:center;text-align:center}}
 @media(prefers-reduced-motion:no-preference){.ttAccess .acArt svg{animation:acPop .25s ease-out}@keyframes acPop{from{transform:scale(.88);opacity:.3}}}
 `}</style>
      <div className="acGrid">
        <div className="acArt">
          {step < 2 ? <KeyRound size={52} /> : <ShieldCheck size={52} />}
          <div>
            Practice account
            <br />
            <b>{samples.length - used.length} codes left</b>
          </div>
        </div>
        <div className="acBody">
          <h3 ref={title} tabIndex={-1}>
            {
              [
                "Lost your phone?",
                "Use a backup code",
                "Review signed-in devices",
                "Access restored",
              ][step]
            }
          </h3>
          {step === 0 && (
            <>
              <p className="acDesc">
                Use a saved code to review devices and sign out the missing
                phone.
              </p>
              <button
                className="acGo"
                disabled={used.length === samples.length}
                onClick={() => go(1)}
              >
                Use a backup code
              </button>
              <button aria-expanded={help} onClick={() => show(!help)}>
                No codes left?
              </button>
              {help && (
                <p className="acDesc">
                  Keep any trusted device signed in. Contact your workspace
                  admin to verify your identity.
                </p>
              )}
            </>
          )}
          {step === 1 && (
            <>
              <p className="acDesc">
                Pick a sample from the printed list. Each works once during this
                practice session.
              </p>
              <div className="acRow">
                {samples.map((s) => (
                  <button
                    key={s}
                    className="acSample"
                    aria-pressed={code === s}
                    onClick={() => {
                      choose(s);
                      fail("");
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
              {error && (
                <p role="alert" className="acDesc">
                  {error}
                </p>
              )}
              <div className="acRow">
                <button
                  aria-label="Back"
                  onClick={() => {
                    choose("");
                    fail("");
                    go(0);
                  }}
                >
                  <ArrowLeft size={18} />
                </button>
                <button className="acGo" disabled={!code} onClick={verify}>
                  Verify code
                </button>
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <p className="acDesc">
                Select devices to sign out. This laptop stays signed in.
              </p>
              {devices.map(({ name, seen, Icon }, i) => (
                <label key={name} className="acDevice">
                  <Icon size={20} />
                  <span>
                    {name}
                    <small>{revoked.includes(i) ? "Signed out" : seen}</small>
                  </span>
                  {i > 0 && !revoked.includes(i) && (
                    <input
                      type="checkbox"
                      checked={marked.includes(i)}
                      onChange={() =>
                        mark(
                          marked.includes(i)
                            ? marked.filter((n) => n !== i)
                            : [...marked, i],
                        )
                      }
                    />
                  )}
                </label>
              ))}
              <button
                className="acGo"
                onClick={() => {
                  remove([...revoked, ...marked]);
                  go(3);
                }}
              >
                {marked.length
                  ? "Sign out " +
                    marked.length +
                    " device" +
                    (marked.length > 1 ? "s" : "")
                  : "Keep current sessions"}
              </button>
            </>
          )}
          {step === 3 && (
            <>
              <p role="status" className="acDesc">
                {marked.length
                  ? "Signed out · " +
                    marked.map((i) => devices[i].name).join(", ")
                  : "No sessions changed."}
              </p>
              <p className="acDesc">
                Cross the used code off your printed list. Check that you can
                still access this laptop.
              </p>
              <button
                onClick={() => {
                  mark([]);
                  go(0);
                }}
              >
                Test another recovery
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
