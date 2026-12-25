"use client";
import { useEffect, useRef, useState } from "react";
import { Paintbrush, Square, RefreshCw } from "lucide-react";
const palettes = [
  {
    name: "Riviera",
    sky: "#ffd69d",
    sun: "#fff4d0",
    sea: "#07869a",
    far: "#d45a39",
    near: "#10394a",
  },
  {
    name: "Dusk",
    sky: "#ebafb0",
    sun: "#ffde96",
    sea: "#514f86",
    far: "#a14053",
    near: "#1e233f",
  },
  {
    name: "Lagoon",
    sky: "#d9ebd0",
    sun: "#fff9ce",
    sea: "#45a9a1",
    far: "#5e8778",
    near: "#073f39",
  },
];
type Artwork = { title: string; palette: number; url?: string };
type Props = {
  initialTitle?: string;
  generate?: (
    title: string,
    palette: string,
    signal: AbortSignal,
  ) => Promise<string>;
};
function Coast({ art }: { art: Artwork }) {
  const color = palettes[art.palette];
  return (
    <div className="print" style={{ background: color.sky, color: color.near }}>
      {art.url ? (
        <img src={art.url} alt={art.title} />
      ) : (
        <>
          <div className="printtitle" data-long={art.title.length > 25}>
            {art.title}
          </div>
          <svg viewBox="0 0 240 214" aria-hidden="true">
            <circle cx="139" cy="66" r="47" fill={color.sun} />
            <path d="M0 88H240V214H0Z" fill={color.sea} />
            <path
              d="M93 91H184L109 95H168L121 101H155L110 106H99L135 100H75L117 94Z"
              fill={color.sun}
              opacity=".8"
            />
            <path d="M0 42L40 55 52 76 74 80 86 105 0 119Z" fill={color.far} />
            <path d="M240 31L205 57 177 92 240 99Z" fill={color.far} />
            <path
              d="M0 89L16 75 35 117 99 165 30 173 0 207Z"
              fill={color.near}
            />
            <path d="M240 95Q214 132 159 154T32 214H240Z" fill={color.sun} />
            <path d="M240 124Q196 144 234 164T140 214H240Z" fill={color.far} />
            <path d="M0 163L55 173 108 214H0Z" fill={color.near} />
            <path
              d="M139 130H175L166 136H146ZM156 103V127H144Z"
              fill={color.sun}
            />
            <path d="M159 105V127H172Z" fill={color.far} />
            <path
              d="M42 27q8 -4 13 2q4 -8 12 -8m-9 18q6 -4 10 1q3 -5 10 -6"
              fill="none"
              stroke={color.near}
              strokeWidth="1.8"
            />
          </svg>
        </>
      )}
    </div>
  );
}
export default function Generate({
  initialTitle = "A morning on the coast",
  generate,
}: Props) {
  const [title, edit] = useState(initialTitle),
    [art, setArt] = useState<Artwork>({ title: initialTitle, palette: 0 }),
    [status, set] = useState<
      "idle" | "busy" | "ready" | "cancelled" | "failed"
    >("idle");
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  function cancel() {
    request.current?.abort();
    request.current = null;
    set("cancelled");
  }
  const busy = status === "busy";
  const clean = title.trim(),
    next = art.title === clean ? (art.palette + 1) % palettes.length : 0;
  async function run() {
    if (!clean || request.current) return;
    const job = new AbortController();
    request.current = job;
    set("busy");
    try {
      let url: string | undefined;
      if (generate) {
        url = await generate(clean, palettes[next].name, job.signal);
        if (!url) throw Error("Missing artwork");
        const image = new Image();
        image.src = url;
        await image.decode();
      } else
        await new Promise<void>((resolve) => {
          const timer = setTimeout(resolve, 1700);
          job.signal.addEventListener(
            "abort",
            () => {
              clearTimeout(timer);
              resolve();
            },
            { once: true },
          );
        });
      if (job.signal.aborted) return;
      setArt({ title: clean, palette: next, url });
      set("ready");
    } catch {
      if (!job.signal.aborted) set("failed");
    } finally {
      if (request.current === job) request.current = null;
    }
  }
  return (
    <div className="ttprint">
      <style>{`
        .ttprint {
          background: var(--card, #fffefa);
          border: 1px solid var(--border, #e3dfd6);
          border-radius: var(--radius, 19px);
          overflow: hidden;
          font: 500 14px/1.5 var(--font-sans, system-ui);
          color: var(--card-foreground, #242c2e);
          container-type: inline-size;
          text-align: left;
          box-shadow: 0 9px 30px #2137320a;
        }
        .ttprint * {
          box-sizing: border-box;
        }
        .ttprint .press {
          display: grid;
          grid-template-columns: 47% 1fr;
        }
        .ttprint .paper {
          display: grid;
          place-items: center;
          padding: 28px;
          background:
            repeating-linear-gradient(115deg, #ffffff12 0px 1px, transparent 1px 3px),
            #e4e1d8;
        }
        .ttprint .print {
          overflow: hidden;
          position: relative;
          width: min(222px, 100%);
          aspect-ratio: 3/4;
          border: 7px solid var(--border, #fffdf7);
          box-shadow:
            0 18px 26px #171e2226,
            0 3px 5px #171e2214;
          transform: rotate(-4deg);
          container-type: inline-size;
        }
        .ttprint .print svg {
          position: absolute;
          width: 100%;
          left: 0;
          bottom: 0;
        }
        .ttprint .print img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .ttprint .printtitle {
          padding: 8% 7% 0;
          font: 600 13cqw/0.95 Georgia;
          letter-spacing: -0.055em;
          overflow-wrap: anywhere;
          text-align: center;
          text-wrap: balance;
          position: relative;
          z-index: 1;
        }
        .ttprint .printtitle[data-long="true"] {
          font-size: 8cqw;
        }
        .ttprint .settings {
          align-self: center;
          padding: clamp(18px, 4cqw, 34px);
          min-width: 0;
        }
        .ttprint .kicker {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          color: var(--muted-foreground, #6b6a60);
        }
        .ttprint strong {
          font: 500 32px/1.25 Georgia;
          letter-spacing: -1.2px;
          display: block;
          margin: 9px 0 20px;
        }
        .ttprint input,
        .ttprint button {
          width: 100%;
          padding: 12px;
          border-radius: var(--radius, 10px);
          color: inherit;
          background: var(--card, white);
          font: inherit;
          border: 1px solid var(--border, #dfded7);
          margin-top: 6px;
        }
        .ttprint input {
          font-size: 16px;
        }
        .ttprint .inks {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 16px 0;
        }
        .ttprint .inks span {
          display: flex;
          padding-left: 6px;
        }
        .ttprint .inks i {
          border: 2px solid white;
          border-radius: 50%;
          width: 23px;
          height: 23px;
          margin-left: -6px;
        }
        .ttprint button {
          background: var(--primary, #183a40);
          color: var(--primary-foreground, white);
          display: flex;
          gap: 9px;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          border: none;
          min-height: 46px;
        }
        .ttprint button:hover {
          background: var(--primary, #23585c);
        }
        .ttprint button:disabled {
          opacity: 0.55;
        }
        .ttprint .progress {
          height: 3px;
          overflow: hidden;
          border-radius: 5px;
          background: var(--muted, #e0e8e7);
        }
        .ttprint .progress:after {
          content: "";
          display: block;
          width: 40%;
          height: 100%;
          background: #165460;
        }
        .ttprint [role="status"] {
          font-size: 12px;
          margin-top: 10px;
          min-height: 18px;
          color: var(--muted-foreground, #566563);
        }
        @media (prefers-reduced-motion: no-preference) {
          .ttprint .progress:after {
            animation: ttink 1s infinite alternate ease-in-out;
          }
          @keyframes ttink {
            to {
              transform: translateX(150%);
            }
          }
          .ttprint .print {
            animation: ttpaper 0.5s ease-out;
          }
          @keyframes ttpaper {
            from {
              opacity: 0.25;
              transform: translateY(-9px) rotate(0);
            }
          }
        }
        @container (max-width:555px) {
          .ttprint .press {
            display: block;
          }
          .ttprint .paper {
            padding: 19px;
          }
          .ttprint .print {
            width: 139px;
            border-width: 5px;
          }
          .ttprint strong {
            font-size: 26px;
            margin: 5px 0 12px;
          }
          .ttprint .inks {
            margin: 12px 0;
          }
        }

.ttprint :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttprint,.ttprint *,.ttprint *::before,.ttprint *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <div className="press">
        <div className="paper">
          <Coast art={art} key={art.palette + art.title} />
        </div>
        <div className="settings">
          <div className="kicker">
            <Paintbrush size={16} />
            {generate ? "Print studio" : "Print studio · Local preview"}
          </div>
          <strong>Travel poster</strong>
          <label>
            Poster title
            <input
              maxLength={48}
              value={title}
              disabled={busy}
              onChange={(e) => {
                edit(e.target.value);
                set("idle");
              }}
            />
          </label>
          <div className="inks">
            <span aria-hidden="true">
              {[
                palettes[next].sky,
                palettes[next].far,
                palettes[next].sea,
                palettes[next].near,
              ].map((c) => (
                <i key={c} style={{ background: c }} />
              ))}
            </span>
            Next palette · {palettes[next].name}
          </div>
          {busy ? (
            <>
              <div
                className="progress"
                role="progressbar"
                aria-label="Generating"
              />
              <button type="button" onClick={cancel}>
                <Square size={14} />
                Cancel generation
              </button>
            </>
          ) : (
            <button type="button" disabled={!clean} onClick={run}>
              <RefreshCw size={16} />
              {status === "ready" ? "Try another palette" : "Generate poster"}
            </button>
          )}
          <div role="status">
            {status === "busy"
              ? "Composing…"
              : status === "cancelled"
                ? "Cancelled. Your title is saved."
                : status === "failed"
                  ? "Couldn’t create the poster. Try again."
                  : status === "ready"
                    ? "Preview ready · " + palettes[art.palette].name
                    : ""}
          </div>
        </div>
      </div>
    </div>
  );
}
