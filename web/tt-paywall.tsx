"use client";
import { useState, useId, useRef } from "react";
import { Download, MapPinned, Check, MountainSnow, Wifi } from "lucide-react";

function TrailMap() {
  const id = useId();
  return (
    <svg
      className="trailmap"
      viewBox="0 0 350 410"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="Illustrated loop trail around a lake"
    >
      <defs>
        <pattern width="42" height="38" id={id} patternUnits="userSpaceOnUse">
          <path d="M9 6l-4 7h8zM30 24l-4 7h8z" fill="#497963" opacity=".32" />
        </pattern>
      </defs>
      <rect x="-500" y="-100" width="1400" height="700" fill="#e8ebcf" />
      <path
        d="M-500 -50H900V85H350Q230 45 212 121T118 160Q100 232 0 206H-500ZM350 150Q260 196 268 270T165 355L128 410H900V150Z"
        fill="#c7dcb8"
      />
      <path
        fill={`url(#${id})`}
        d="M-500 0H900V146H350Q270 100 208 160T52 213L0 278H-500ZM200 410Q258 370 269 279T350 193H900V410Z"
      />
      {Array.from({ length: 11 }, (_, n) => (
        <g
          key={n}
          fill="none"
          stroke="#82945c"
          strokeOpacity=".35"
          strokeWidth=".9"
        >
          <ellipse
            cx="42"
            cy="48"
            rx={32 + 12 * n}
            ry={18 + 9 * n}
            transform="rotate(-28 42 48)"
          />
          <ellipse
            cx="364"
            cy="380"
            rx={54 + 12 * n}
            ry={56 + 17 * n}
            transform="rotate(13 364 380)"
          />
        </g>
      ))}
      <path
        d="M-500 290L-12 334Q60 348 78 282T145 193Q204 186 271 125T378 83L900 -20"
        fill="none"
        stroke="#fffefa"
        strokeWidth="7"
      />
      <path
        d="M144 218Q180 184 173 148Q159 101 212 134T222 194Q188 215 211 244T160 264Q103 249 144 218Z"
        fill="#7bbabd"
        stroke="#cee9de"
        strokeWidth="4"
      />
      <path
        d="M122 302Q69 279 90 223T100 162Q85 106 157 94T233 92Q298 146 253 210T233 271Q220 318 122 302Z"
        fill="none"
        stroke="#fff"
        strokeWidth="10"
      />
      <path
        className="trailpath"
        d="M122 302Q69 279 90 223T100 162Q85 106 157 94T233 92Q298 146 253 210T233 271Q220 318 122 302Z"
        pathLength="1"
        fill="none"
        stroke="#136345"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <circle
        cx="122"
        cy="302"
        r="10"
        fill="#ec763d"
        stroke="white"
        strokeWidth="4"
      />
      <path
        d="M247 205l-9 15h18Z"
        fill="#fff"
        stroke="#155e45"
        strokeWidth="3"
      />
    </svg>
  );
}
type Props = {
  trail?: string;
  map?: React.ReactNode;
  distance?: string;
  duration?: string;
  price?: string;
  onUnlock?: (price: string) => Promise<void>;
  onPreview?: () => void;
};
export default function Paywall({
  trail = "Cedar Loop",
  map,
  distance = "3 km",
  duration = "45 minutes",
  price = "$4",
  onUnlock,
  onPreview,
}: Props) {
  const [step, show] = useState<"start" | "offer" | "free" | "paid">("start"),
    [pending, wait] = useState(false),
    [error, fail] = useState(false);
  const lock = useRef(false);
  async function unlock() {
    if (lock.current) return;
    lock.current = true;
    fail(false);
    wait(true);
    try {
      await onUnlock?.(price);
      show("paid");
    } catch {
      fail(true);
    } finally {
      lock.current = false;
      wait(false);
    }
  }
  return (
    <div className="ttmapaccess">
      <style>{`
        .ttmapaccess {
          container-type: inline-size;
          background: var(--card, #fffefa);
          font: 500 14px/1.55 var(--font-sans, system-ui);
          color: var(--card-foreground, #14392e);
          text-align: left;
          overflow: hidden;
          overflow-wrap: anywhere;
          border: 1px solid var(--border, #dce4d7);
          border-radius: var(--radius, 20px);
          box-shadow: 0 12px 28px #23492810;
        }
        .ttmapaccess * {
          box-sizing: border-box;
        }
        .ttmapaccess .maplayout {
          display: grid;
          grid-template-columns: 47% 1fr;
        }
        .ttmapaccess .landscape {
          position: relative;
          min-height: 390px;
          overflow:hidden;
        }
        .ttmapaccess .trailmap {
          display: block;
          position: absolute;
          inset: 0;
          width: 100%;
          height: 94%;
          overflow:visible;
        }
        .ttmapaccess .maplegend {
          position: absolute;
          bottom: 15px;
          left: 15px;
          right: 15px;
          background: #fffef8ed;
          border-radius: var(--radius, 13px);
          box-shadow: 0 4px 16px #2a42341f;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 13px;
        }
        .ttmapaccess .maplegend b {
          display: block;
          font-size: 16px;
        }
        .ttmapaccess .mapcontent {
          align-self: center;
          padding: clamp(20px, 4cqw, 36px);
        }
        .ttmapaccess .ridgeword {
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 680;
          font-size: 17px;
          letter-spacing: -0.6px;
        }
        .ttmapaccess .mapcontent strong {
          display: block;
          font: 500 clamp(28px, 4.6cqw, 37px)/1.03 Georgia;
          letter-spacing: -0.04em;
          max-width: 15ch;
          margin: 27px 0 12px;
          text-wrap: balance;
        }
        .ttmapaccess .mapcopy {
          color: var(--muted-foreground, #51645b);
          font-weight: 420;
          max-width: 40ch;
          margin-bottom: 20px;
        }
        .ttmapaccess .mapcopy b {
          display: block;
          color: var(--foreground, #14392e);
          font-weight: 650;
        }
        .ttmapaccess .mapcontent button {
          display: flex;
          width: 100%;
          align-items: center;
          justify-content: center;
          gap: 7px;
          background: var(--primary, #164c39);
          color: var(--primary-foreground, white);
          font: inherit;
          padding: 12px;
          border: 1px solid #164c39;
          border-radius: var(--radius, 11px);
          margin-top: 9px;
          cursor: pointer;
        }
        .ttmapaccess .mapcontent button:hover {
          background: var(--primary, #103528);
        }
        .ttmapaccess .mapcontent button.online {
          color: var(--foreground, #164c39);
          background: var(--card, white);
          border-color: var(--border, #a3beaf);
        }
        .ttmapaccess .mapcontent button.online:hover {
          background: var(--muted, #e5f0e9);
        }
        .ttmapaccess button:disabled {
          opacity: 0.6;
        }
        .ttmapaccess [role="alert"] {
          color: var(--foreground, #9e301a);
          font-size: 13px;
        }
        @container (max-width:560px) {
          .ttmapaccess .maplayout {
            display: block;
          }
          .ttmapaccess .landscape {
            min-height: 0;
            height: 260px;
          }
          .ttmapaccess .trailmap {
            height: 84%;
          }
          .ttmapaccess .maplegend {
            padding: 8px 12px;
            bottom: 9px;
            left: 9px;
            right: 9px;
          }
          .ttmapaccess .maplegend b {
            font-size: 14px;
          }
          .ttmapaccess .mapcontent strong {
            margin-top: 14px;
            max-width: 18ch;
          }
          .ttmapaccess .mapcontent {
            padding: 18px;
          }
        }
        @media (prefers-reduced-motion: no-preference) {
          .ttmapaccess .trailpath {
            stroke-dasharray: 1;
            animation: trailreveal 1.4s ease-out both;
          }
          @keyframes trailreveal {
            from {
              stroke-dashoffset: 1;
            }
            to {
              stroke-dashoffset: 0;
            }
          }
        }

.ttmapaccess :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttmapaccess,.ttmapaccess *,.ttmapaccess *::before,.ttmapaccess *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="maplayout">
        <div className="landscape">
          {map ?? <TrailMap />}
          <div className="maplegend">
            <MapPinned size={24} />
            <div>
              <b>{trail}</b>
              {distance} · {duration}
            </div>
          </div>
        </div>
        <div className="mapcontent">
          <div className="ridgeword">
            <MountainSnow size={22} />
            Ridge
          </div>
          <div aria-live="polite">
            <strong>
              {step === "start"
                ? "Take the map with you"
                : step === "offer"
                  ? "Explore offline"
                  : step === "free"
                    ? "You’re on the free plan"
                    : onUnlock
                      ? "Offline access ready"
                      : "Demo unlocked"}
            </strong>
            <div className="mapcopy">
              {step === "start" ? (
                "The map is free online. Downloading it for areas without a signal requires a subscription."
              ) : step === "offer" ? (
                <>
                  <b>{price} a month</b>Renews monthly until cancelled. Keep
                  using the online map for free.
                </>
              ) : step === "free" ? (
                "Your map is open. You’ll need a connection to see it on the trail."
              ) : onUnlock ? (
                "You now have offline access."
              ) : (
                "Preview only. No payment or file download took place."
              )}
            </div>
          </div>
          {error && (
            <div role="alert">
              Couldn’t verify access. Try again or keep using the free map.
            </div>
          )}
          {step === "start" ? (
            <button type="button" onClick={() => show("offer")}>
              <Download size={16} />
              Download map
            </button>
          ) : step === "offer" ? (
            <>
              <button type="button" disabled={pending} onClick={unlock}>
                {pending
                  ? "Checking access…"
                  : onUnlock
                    ? "Subscribe · " + price + " monthly"
                    : "Try demo upgrade"}
              </button>
              <button
                type="button"
                className="online"
                disabled={pending}
                onClick={() => {
                  fail(false);
                  show("free");
                  onPreview?.();
                }}
              >
                <Wifi size={16} />
                Continue free
              </button>
            </>
          ) : step === "free" ? (
            <button
              type="button"
              className="online"
              onClick={() => show("offer")}
            >
              View options
            </button>
          ) : onUnlock ? (
            <div className="ridgeword">
              <Check size={18} />
              Subscribed
            </div>
          ) : (
            <button type="button" onClick={() => show("start")}>
              Reset demo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
