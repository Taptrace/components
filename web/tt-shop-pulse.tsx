"use client";
import { useState } from "react";
function Panel({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <section className="tti">
      <style>{`
.tti{container-type:inline-size;width:100%;min-width:0;text-align:left;color:var(--card-foreground, #192427);border:1px solid #15262814;border-radius:var(--radius, 20px);background:var(--card, white);box-shadow:0 12px 35px #25384c0c;padding:clamp(13px,3%,26px);font:500 13px/1.5 var(--font-sans, system-ui)}
.tti,.tti *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
.tti .ttseg{display:flex;gap:3px;flex-wrap:wrap;padding:4px;background:var(--muted, #f1f4f3);border-radius:var(--radius, 13px);width:fit-content;max-width:100%}
.tti .ttseg button{border:0;background:transparent;color:var(--muted-foreground, #52605c);padding:8px 16px;min-height:35px}
.tti .ttseg button[aria-pressed=true]{background:var(--card, white);color:var(--foreground, #132e28);box-shadow:0 1px 4px #12271a17}
.tti .ttseg button:disabled,.tti button:disabled{cursor:wait;opacity:.65}
@container(max-width:400px){.tti .ttseg{width:100%}.tti .ttseg button{padding:7px 8px;flex:auto}}
.tti .rail{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
.tti small{color:var(--muted-foreground, #576672);font-size:12px}
.tti h3{font:650 25px/1.2 var(--font-sans, system-ui);letter-spacing:-.04em;color:inherit;margin:5px 0 17px}
.tti .metric{font-size:clamp(22px,5cqw,32px);letter-spacing:-.05em;font-weight:600;font-variant-numeric:tabular-nums}
.tti button{font:inherit;background:var(--card, white);color:inherit;border:1px solid var(--border, #dfe5e7);border-radius:var(--radius, 10px);padding:9px 12px;cursor:pointer;min-height:40px}
.tti button:focus-visible{outline:3px solid #375afa;outline-offset:2px}
.tti button[aria-pressed=true]{background:var(--primary, #142627);color:var(--primary-foreground, white);border-color:transparent}
.tti .ttipair{display:grid;grid-template-columns:1.5fr 1fr;gap:12px;margin-top:14px}
.tti .tile{border:1px solid var(--border, #e3e8eb);border-radius:var(--radius, 16px);padding:16px;min-width:0}
.tti .item{padding:10px 0;border-top:1px solid var(--border, #eef1f2)}
.tti .draw{transition:width .45s,transform .4s,background .35s;transform-origin:bottom}
.tti output{display:block;margin-top:14px;background:var(--muted, #f2f6f6);border-radius:var(--radius, 10px);padding:12px;overflow-wrap:anywhere}
@container(max-width:510px){.tti .ttipair{grid-template-columns:1fr}.tti .tile{padding:12px}}
@media(prefers-reduced-motion:reduce){.tti .draw{transition:none}}

.tti :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.tti,.tti *,.tti *::before,.tti *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <small>{eyebrow}</small>
      <h3>{title}</h3>
      {children}
    </section>
  );
}

export default function ShopPulse({
  orders = [
    {
      ref: "0182",
      name: "Linen tote",
      art: "bag",
      value: 84,
      channel: "Store",
      packed: true,
    },
    {
      ref: "0183",
      name: "Ribbed glass",
      art: "glass",
      value: 56,
      channel: "Online",
      packed: false,
    },
    {
      ref: "0184",
      name: "Oak stool",
      art: "stool",
      value: 249,
      channel: "Online",
      packed: true,
    },
    {
      ref: "0185",
      name: "Desk tray",
      art: "tray",
      value: 95,
      channel: "Store",
      packed: false,
    },
  ],
  initialChannel = "All",
  channels = [],
  onExport,
  caption = "Maison · Orders today",
  onChannel,
}: {
  orders?: {
    art?: "bag" | "glass" | "stool" | "tray";
    image?: string;
    ref: string;
    name: string;
    value: number;
    channel: string;
    packed: boolean;
  }[];
  initialChannel?: string;
  channels?: string[];
  caption?: string;
  onChannel?: (channel: string) => void;
  onExport?: (ref: string) => void | Promise<void>;
} = {}) {
  const [filter, set] = useState(initialChannel),
    [selected, choose] = useState(""),
    [sent, send] = useState(""),
    [pending, wait] = useState(false),
    [failed, fail] = useState(false);
  if (
    new Set(orders.map((o) => o.ref)).size !== orders.length ||
    orders.some(
      (o) =>
        !o.ref.trim() ||
        !o.channel.trim() ||
        o.channel === "All" ||
        !Number.isFinite(o.value) ||
        o.value < 0,
    )
  ) {
    return (
      <Panel title="Store overview" eyebrow={caption}>
        <output>
          Provide unique order references, named channels and nonnegative
          amounts.
        </output>
      </Panel>
    );
  }
  const money = (amount: number) =>
    amount.toLocaleString("en-IE", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      maximumFractionDigits: 2,
    });
  const max = orders.reduce((peak, o) => Math.max(peak, o.value), 0) || 1;
  const options = [
    ...new Set(["All", ...channels, ...orders.map((o) => o.channel), filter]),
  ];
  function inspect(ref: string) {
    choose(ref);
    send("");
    fail(false);
  }
  const data = orders.filter((o) => filter === "All" || filter === o.channel),
    current = data.find((o) => o.ref === selected) ?? data[0];
  // Keep the selected order in the chart, even in a long list.
  const offset = Math.max(0, Math.floor(data.indexOf(current) / 5) * 5);
  const visible = data.slice(offset, offset + 5);
  const total = data.reduce((s, o) => s + Math.round(o.value * 100), 0) / 100,
    done = data.filter((o) => o.packed).length;
  return (
    <Panel title="Store overview" eyebrow={caption}>
      <style>{`.tti .ttsales{background:radial-gradient(ellipse at 88% 130%,#287460,transparent 67%),#102f30;color:white;display:flex;flex-direction:column;justify-content:space-between}
.tti .ttorders{max-height:322px;overflow:auto}
.tti .ttorders button{border:0;text-align:left;padding:11px 10px;gap:12px;flex-wrap:nowrap}
.tti .ttorders button:hover:not([aria-pressed=true]){background:var(--muted, #f3f7f5)}
.tti .ttorders button b{flex:none}
.tti .ttorders button small{display:block;font-size:11px;color:inherit;opacity:.8}
.tti .ttorders button[aria-pressed=true]{background:var(--muted, #e5f4eb);color:var(--foreground, #123d30)}
.tti .ttbars{display:flex;align-items:end;gap:4px;height:90px;margin-top:12px}
.tti .ttbars button{padding:0;flex:1;height:100%;background:none;border:0;display:flex;align-items:center;flex-direction:column;justify-content:end;gap:5px;color:#f0fff8}
.tti .ttbars button[aria-pressed=true]{background:transparent}
.tti .ttbars button:focus-visible{outline-color:#fff}
.tti .ttbars button span{display:block;width:100%;background:#78c0ae;border-radius:5px 5px 2px 2px}
.tti .ttbars button:is([aria-pressed=true],:hover) span{background:var(--muted, #d8ff78)}
.tti .ttbars button:hover span{filter:brightness(1.1)}
.tti .ttsaleHint{color:#d4eede;font-size:12px;margin-top:8px}


.tti .ttbars button i{font:550 11px var(--font-sans, system-ui);color:inherit;white-space:nowrap}
.tti .ttbars button span{transition:height .38s ease,background .2s}
.tti .ttbars button[aria-pressed=true] i{color:#dbff83;font-weight:750}
.tti .ttpack{display:flex;flex-direction:column;justify-content:space-between;background:var(--muted, #f5f8f4)}
.tti .ttdial{position:relative;width:100px;height:100px;align-self:center;display:grid;place-items:center;margin:6px 0}
.tti .ttdial svg{position:absolute;inset:0;transform:rotate(-90deg);width:100%;height:100%}
.tti .ttdial circle{transition:stroke-dasharray .5s ease}
.tti .ttpack small{text-align:center}
.tti .ttorders button>span:last-of-type{flex:1}
.tti .ttthumb{height:44px;width:44px;flex:none;border-radius:var(--radius, 10px);display:grid;place-items:center;background:var(--muted, #f1ede5);color:var(--foreground, #40372b);overflow:hidden}
.tti .ttthumb img{width:100%;height:100%;object-fit:cover}
.tti .ttorders .ttthumb svg{width:38px;height:38px}
.tti .ttorders button{margin:0;padding:9px;gap:10px}
.tti .ttorders{padding:8px}
.tti .ttdetail{display:flex;flex-direction:column;gap:9px}
.tti .ttdetail h3{font-size:21px;margin:0}
.tti .ttdetail button{order:1;margin-top:auto;background:var(--primary, #102f30);color:var(--primary-foreground, white);border:0}
.tti .ttdetail button:hover{background:var(--primary, #23544a)}
.tti .ttdetail output{background:transparent;padding:0;margin:0 0 10px;color:var(--muted-foreground, #425652)}
.tti .ttdetail output:before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:currentColor;margin-right:6px}
.tti .ttdetail output[data-state="ok"]{color:var(--muted-foreground, #126446)}
.tti .ttdetail output[data-state="error"]{color:var(--foreground, #a53121)}
@container(max-width:510px){.tti .ttpack{display:grid;grid-template-columns:1fr auto;align-items:center}.tti .ttdial{grid-area:1/2/3/3;width:70px;height:70px;margin:0}.tti .ttpack small{text-align:left}.tti .ttdial .metric{font-size:17px}.tti .ttorders{padding:5px}.tti .ttorders button{gap:6px;padding:7px}}
@media(prefers-reduced-motion:reduce){.tti .ttbars button span,.tti .ttdial circle{transition:none}}
`}</style>
      <div className="ttseg">
        {options.map((v) => (
          <button
            type="button"
            key={v}
            disabled={pending}
            aria-pressed={filter === v}
            onClick={() => {
              set(v);
              onChannel?.(v);
              inspect("");
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {current ? (
        <>
          <div className="ttipair">
            <div className="tile ttsales">
              Gross sales
              <div className="metric">{money(total)}</div>
              <div
                className="ttbars"
                role="group"
                aria-label="Choose an order by value"
              >
                {visible.map((o) => (
                  <button
                    type="button"
                    key={o.ref}
                    aria-label={
                      "Inspect order " + o.ref + " · " + money(o.value)
                    }
                    title={o.name + " · " + money(o.value)}
                    aria-pressed={current === o}
                    disabled={pending}
                    onClick={() => inspect(o.ref)}
                  >
                    <span
                      className="draw"
                      style={{
                        height: o.value
                          ? Math.max(2, (68 * o.value) / max) + "px"
                          : "0",
                      }}
                    />
                    <i aria-hidden="true">
                      {money(o.value).length <= 6
                        ? money(o.value)
                        : "№" + (data.indexOf(o) + 1)}
                    </i>
                  </button>
                ))}
              </div>
              <div className="ttsaleHint">
                {data.length > 5
                  ? `${offset + 1}–${offset + visible.length} of `
                  : ""}
                {data.length} {data.length === 1 ? "order" : "orders"} ·{" "}
                {money(total / data.length)} average
              </div>
            </div>
            <div className="tile ttpack">
              <span>Ready to ship</span>
              <div className="ttdial">
                <svg
                  viewBox="0 0 100 100"
                  aria-hidden="true"
                  fill="none"
                  strokeWidth="8"
                >
                  <circle cx="50" cy="50" r="45" stroke="#e1e9e1" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    pathLength="100"
                    stroke="#14745b"
                    strokeLinecap={done ? "round" : "butt"}
                    strokeDasharray={`${(100 * done) / data.length} 100`}
                  />
                </svg>
                <div className="metric">
                  {done} / {data.length}
                </div>
              </div>
              <small>{data.length - done} awaiting packing</small>
            </div>
          </div>
          <div className="ttipair">
            <div className="tile ttorders">
              {data.map((o) => (
                <button
                  type="button"
                  key={o.ref}
                  style={{ width: "100%" }}
                  className="rail"
                  disabled={pending}
                  aria-label={o.name + " " + money(o.value)}
                  onClick={() => inspect(o.ref)}
                  aria-pressed={o === current}
                >
                  <span className="ttthumb" aria-hidden="true">
                    {o.image ? (
                      <img src={o.image} alt="" />
                    ) : o.art ? (
                      <svg
                        viewBox="0 0 48 48"
                        fill="none"
                        strokeLinejoin="round"
                      >
                        <ellipse
                          cx="25"
                          cy="41"
                          rx="16"
                          ry="3"
                          fill="#39230c"
                          opacity=".13"
                        />
                        {o.art === "bag" ? (
                          <>
                            <path
                              d="M18 19V11a6 6 0 0 1 12 0v8"
                              stroke="#73553a"
                              strokeWidth="3"
                            />
                            <path d="M10 14h28l3 26H7Z" fill="#c29a63" />
                            <path d="M12 14h24l-2 26H9Z" fill="#ebcc94" />
                            <path d="M15 19h17v9H15z" fill="#2c5146" />
                          </>
                        ) : o.art === "glass" ? (
                          <>
                            <path
                              d="M10 9h28l-4 30q-10 4-20 0Z"
                              fill="#84b9af"
                              stroke="#53877d"
                            />
                            <path
                              d="M14 10l3 28m2-28 1 28m4-28v28m5-28-1 28m6-28-3 28"
                              stroke="#cae6dc"
                              strokeWidth="2"
                            />
                            <ellipse
                              cx="24"
                              cy="9"
                              rx="14"
                              ry="4"
                              fill="#609d92"
                              stroke="#e9fffc"
                            />
                          </>
                        ) : o.art === "stool" ? (
                          <>
                            <path
                              d="M14 14 9 39m25-25 5 25M24 14v28"
                              stroke="#8c5325"
                              strokeWidth="5"
                            />
                            <ellipse
                              cx="24"
                              cy="16"
                              rx="18"
                              ry="8"
                              fill="#9c5f32"
                            />
                            <ellipse
                              cx="24"
                              cy="12"
                              rx="18"
                              ry="8"
                              fill="#da9957"
                            />
                          </>
                        ) : (
                          <>
                            <path
                              d="M4 22 27 10 44 20v8L20 41 4 30Z"
                              fill="#633d30"
                            />
                            <path d="M4 22 27 10 44 20 20 33Z" fill="#af7960" />
                            <path d="M9 22 27 13 39 20 20 30Z" fill="#805442" />
                          </>
                        )}
                      </svg>
                    ) : (
                      o.name.slice(0, 1)
                    )}
                  </span>
                  <span>
                    {o.name}
                    <small>
                      #{o.ref} · {o.channel}
                    </small>
                  </span>
                  <b>{money(o.value)}</b>
                </button>
              ))}
            </div>
            <div className="tile ttdetail">
              <small>
                Order #{current.ref} · {current.channel}
              </small>
              <h3>{current.name}</h3>
              <div className="rail">
                <b>{money(current.value)}</b>
                {total > 0 && (
                  <small>
                    {Math.round(
                      (100 * (Math.round(current.value * 100) / 100)) / total,
                    )}
                    % of sales
                  </small>
                )}
              </div>
              <button
                type="button"
                disabled={pending}
                onClick={async () => {
                  wait(true);
                  fail(false);
                  send("");
                  try {
                    if (onExport) await onExport(current.ref);
                    else {
                      const a = document.createElement("a");
                      a.href =
                        "data:application/json;charset=utf-8," +
                        encodeURIComponent(JSON.stringify(current, null, 2));
                      a.download = "order-" + current.ref + ".json";
                      a.click();
                    }
                    send(current.ref);
                  } catch {
                    fail(true);
                  } finally {
                    wait(false);
                  }
                }}
              >
                {pending ? "Exporting…" : "Export order"}
              </button>
              <output
                data-state={
                  failed ? "error" : current.packed ? "ok" : "waiting"
                }
              >
                {failed
                  ? "Export failed. Try again."
                  : sent === current.ref
                    ? "Export requested"
                    : current.packed
                      ? "Ready to ship"
                      : "Awaiting packing"}
              </output>
            </div>
          </div>
        </>
      ) : (
        <output>No orders for this channel.</output>
      )}
    </Panel>
  );
}

