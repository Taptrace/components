"use client";
import { useState } from "react";
import { MountainSnow, Mail, CheckCircle2 } from "lucide-react";
type AuthProvider = {
  send: (email: string) => Promise<void>;
  verify: (email: string, code: string) => Promise<boolean>;
};
export default function Auth({ provider }: { provider?: AuthProvider }) {
  const [step, go] = useState<"email" | "code" | "done">("email"),
    [email, setEmail] = useState(""),
    [code, setCode] = useState(""),
    [busy, wait] = useState(false),
    [error, show] = useState("");
  async function submit() {
    if (busy) return;
    wait(true);
    show("");
    try {
      if (step === "email") {
        await provider?.send(email);
        go("code");
        return;
      }
      const valid = provider
        ? await provider.verify(email, code)
        : code === "280734";
      if (valid) go("done");
      else
        show(
          provider
            ? "Check the code and try again."
            : "That code doesn’t match. Try 280734.",
        );
    } catch {
      show("Couldn’t reach the sign-in service. Try again.");
    } finally {
      wait(false);
    }
  }
  function reset() {
    go("email");
    setCode("");
    show("");
  }
  return (
    <div className="ttridge">
      <style>{`
        .ttridge {
          container-type: inline-size;
          overflow: hidden;
          background: var(--card, white);
          box-shadow: 0 6px 24px #0018060d;
          border: 1px solid var(--border, #dce5de);
          border-radius: var(--radius, 22px);
          color: var(--card-foreground, #142e24);
          text-align: left;
          font: 500 14px/1.5 var(--font-sans, system-ui);
        }
        .ttridge * {
          box-sizing: border-box;
        }
        .ttridge .passgrid {
          display: grid;
          grid-template-columns: 43% 1fr;
        }
        .ttridge .summit {
          overflow: hidden;
          position: relative;
          background: linear-gradient(#94bbc6, #fce3ab 65%);
          min-height: 390px;
          isolation: isolate;
          padding: 25px;
        }
        .ttridge .summit b {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 23px;
          letter-spacing: -1px;
        }
        .ttridge .summit svg.land {
          width: 100%;
          height: 100%;
          position: absolute;
          inset: 0;
          z-index: -1;
        }
        .ttridge .summit:after {
          content: "";
          position: absolute;
          left: 51%;
          top: 26%;
          width: 25%;
          aspect-ratio: 1;
          background: var(--muted, #fff5cc);
          border-radius: 50%;
          box-shadow: 0 0 38px #ffedb7;
          z-index: -2;
        }
        .ttridge .summit small {
          position: absolute;
          bottom: 25px;
          color: white;
          font-weight: 550;
          letter-spacing: 1.5px;
        }
        .ttridge .access {
          min-width: 0;
          display: grid;
          align-content: center;
          padding: clamp(22px, 5cqw, 42px);
          overflow-wrap: anywhere;
        }
        .ttridge .title {
          font-size: clamp(24px, 4cqw, 31px);
          letter-spacing: -1px;
          font-weight: 620;
          margin: 10px 0 3px;
        }
        .ttridge .hint {
          font-size: 14px;
          color: var(--muted-foreground, #576961);
          margin-bottom: 20px;
        }
        .ttridge input,
        .ttridge button {
          border: 1px solid var(--border, #ced8d4);
          border-radius: var(--radius, 11px);
          padding: 12px;
          font: inherit;
          width: 100%;
          color: inherit;
          background: var(--card, white);
          min-height: 46px;
          margin-top: 6px;
        }
        .ttridge input {
          font-size: 16px;
        }
        .ttridge input:focus {
          outline: 2px solid #236147;
          outline-offset: 1px;
        }
        .ttridge input[inputmode="numeric"] {
          font: 600 22px monospace;
          letter-spacing: 0.4em;
          text-align: center;
        }
        .ttridge button {
          cursor: pointer;
          border: 0;
        }
        .ttridge button[type="submit"] {
          background: var(--primary, #174635);
          color: var(--primary-foreground, white);
          margin-top: 16px;
        }
        .ttridge button[type="submit"]:hover {
          background: var(--primary, #0e3023);
        }
        .ttridge button:disabled {
          opacity: 0.6;
        }
        .ttridge [role="alert"] {
          margin-top: 8px;
          font-size: 13px;
          color: var(--foreground, #ae3419);
        }
        @container (max-width:560px) {
          .ttridge .passgrid {
            display: block;
          }
          .ttridge .summit {
            min-height: 160px;
            padding: 15px;
          }
          .ttridge .summit small {
            display: none;
          }
          .ttridge .summit:after {
            width: 16%;
            top: 15%;
          }
        }

.ttridge :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttridge,.ttridge *,.ttridge *::before,.ttridge *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="passgrid">
        <div className="summit">
          <b>
            <MountainSnow />
            Ridge
          </b>
          <svg
            className="land"
            viewBox="0 0 320 400"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="#849a89"
              d="M0 180L42 154 65 170 125 120 194 208 253 144 320 202V400H0Z"
            />
            <path
              fill="#fff1d4"
              d="M84 154L125 120 164 170 130 145 125 153 115 141Z"
            />
            <path
              fill="#54786c"
              d="M0 137L55 195 73 190 140 243 248 188 320 145V400H0Z"
            />
            <path fill="#305c50" d="M0 196Q88 254 152 260T320 221V400H0Z" />
            <path fill="#b1d1bd" d="M0 261H320V400H0Z" />
            <path
              fill="#eae4bc"
              d="M116 274H235L154 278 206 283 66 287 148 281 112 279 183 276Z"
            />
            <path
              fill="#1e473e"
              d="M0 222L84 293 0 301M320 227L202 300 320 310Z"
            />
            <path
              fill="#0e332a"
              d="M0 286L92 331 195 318 244 295 250 263 256 290 280 285 290 238 300 276 320 254V400H0Z"
            />
          </svg>
          <small>THE ALPINE CLUB</small>
        </div>
        <div className="access">
          {step === "done" ? (
            <div role="status">
              <CheckCircle2 />
              <div className="title">
                {provider ? "Signed in" : "Demo complete"}
              </div>
              {!provider && (
                <div className="hint">No account or session was created.</div>
              )}
              <button type="button" onClick={reset}>
                Start again
              </button>
            </div>
          ) : (
            <form
              onSubmit={(ev) => {
                ev.preventDefault();
                void submit();
              }}
            >
              <Mail size={22} />
              <div className="title">
                {step === "email" ? "Welcome back" : "Check your code"}
              </div>
              {step === "email" ? (
                <>
                  <div className="hint">
                    {provider
                      ? "We’ll email you a six-digit code."
                      : "Use a sample email. Nothing will be sent."}
                  </div>
                  <label>
                    Email address
                    <input
                      key="address"
                      type="email"
                      aria-label={provider ? "Email address" : "Sample email"}
                      value={email}
                      required
                      disabled={busy}
                      placeholder="you@example.com"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        show("");
                      }}
                    />
                  </label>
                </>
              ) : (
                <>
                  <div className="hint">
                    {provider ? "We sent a code to " : "Demo code for "}
                    <b>{email}</b>
                    {!provider && " · 280734"}
                  </div>
                  <label>
                    Six-digit code
                    <input
                      autoFocus
                      key="code"
                      required
                      inputMode="numeric"
                      autoComplete={provider ? "one-time-code" : "off"}
                      pattern="[0-9]{6}"
                      aria-invalid={!!error}
                      disabled={busy}
                      aria-label={provider ? "Verification code" : "Demo code"}
                      value={code}
                      placeholder="000000"
                      onChange={(e) => {
                        setCode(
                          e.target.value.replace(/[^0-9]/g, "").slice(0, 6),
                        );
                        show("");
                      }}
                    />
                  </label>
                </>
              )}
              {error && <div role="alert">{error}</div>}
              <button type="submit" disabled={busy}>
                {busy
                  ? "Please wait…"
                  : step === "code"
                    ? "Verify code"
                    : "Continue"}
              </button>
              {step === "code" && (
                <button type="button" disabled={busy} onClick={reset}>
                  Change email
                </button>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
