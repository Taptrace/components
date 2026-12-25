"use client";
import { useState } from "react";
import {
  CheckCheck,
  MessageSquare,
  FileText,
  GitBranch,
  Undo2,
} from "lucide-react";

const filters = ["All", "Comments", "Updates", "Files"];
const events = [
  [
    "Lina Park",
    "commented on",
    "New checkout",
    "Can we show delivery before asking for payment?",
    "10:48",
    1,
    "#9bb9fc",
    "#1a59a4",
  ],
  [
    "Noah Ellis",
    "published",
    "Pricing page",
    "Version 12 is ready for review.",
    "10:26",
    2,
    "#ffce8f",
    "#e45530",
  ],
  [
    "Sofia Reyes",
    "shared",
    "Brand assets",
    "Spring collection · 6 images",
    "09:12",
    3,
    "#9ceada",
    "#007c66",
  ],
  [
    "Ari Bell",
    "replied on",
    "Mobile signup",
    "The keyboard was covering the next step. Fixed in v3.",
    "17:31",
    1,
    "#fac4da",
    "#bc4074",
  ],
  [
    "Lina Park",
    "updated",
    "Design system",
    "Added focus states for keyboard navigation.",
    "14:02",
    2,
    "#9bb9fc",
    "#1a59a4",
  ],
  [
    "Noah Ellis",
    "shared",
    "Research notes",
    "Mobile checkout interviews · 8 pages",
    "11:20",
    3,
    "#ffce8f",
    "#e45530",
  ],
] as const;
export default function ActivityFeed() {
  const [tab, select] = useState(0),
    [unread, set] = useState([0, 1, 3]),
    [restore, remember] = useState<number[]>([]),
    [expanded, open] = useState(-1);
  return (
    <section className="ttActivity" aria-label="Team activity">
      <style>{`
.ttActivity{container-type:inline-size;width:min(100%,694px);margin:0 auto;overflow:hidden;border-radius:var(--radius,23px);background:var(--card,#fff);color:var(--card-foreground,#17191e);border:1px solid var(--border,#e7e7e9);box-shadow:0 5px 15px #06153504,0 1px 3px #06153505;--sub:var(--muted-foreground,#676a73);--link:var(--primary,#2458dc);text-align:left;font-size:14px;line-height:1.45;font-family:var(--font-sans,inherit)}
.ttActivity *{box-sizing:border-box}.ttActivity button{cursor:pointer;font:inherit;color:inherit;background:none;padding:0;border:0;text-align:left;letter-spacing:-.015em}
.ttActivity button:focus-visible{outline:2px solid var(--link);outline-offset:-2px}
.ttActivity .actHead,.ttActivity .actTab,.ttActivity .actHead button,.ttActivity .actLabel{display:flex;align-items:center;gap:10px}
.ttActivity .actHead{padding:24px 25px 19px;font-size:18px;font-weight:600;letter-spacing:-.04em;flex-wrap:wrap}
.ttActivity .actHead span{color:var(--link);background:color-mix(in srgb,var(--link) 8%,transparent);border-radius:22px;display:inline-block;padding:3px 9px;font-size:12px;letter-spacing:0;font-weight:500;animation:ttReveal .26s ease-out}
.ttActivity .actHead button{margin-left:auto;border:1px solid var(--border,#e6e7ea);border-radius:10px;font-size:13px;font-weight:500;padding:8px 12px;gap:6px}
.ttActivity .actTab{padding:0 24px 18px;border-bottom:1px solid var(--border,#ececf0)}
.ttActivity .actTabs{display:grid;grid-template-columns:repeat(4,1fr);background:var(--muted,#f3f4f6);border-radius:12px;padding:4px;position:relative;width:min(100%,470px)}
.ttActivity .actTabs:before{content:"";position:absolute;inset:4px auto 4px 4px;width:calc(25% - 2px);border-radius:9px;background:var(--card,white);box-shadow:0 1px 4px #10173519;transform:translateX(var(--offset));transition:transform .36s cubic-bezier(.2,.88,.27,1.07)}
.ttActivity .actTabs button{font-size:13px;font-weight:500;text-align:center;z-index:1;height:32px;color:var(--sub)}
.ttActivity .actTabs button[aria-pressed=true]{color:var(--link)}
.ttActivity .actLabel{font-size:12px;font-weight:600;padding:18px 26px 6px;color:var(--sub)}
.ttActivity .actRow{display:grid;grid-template-columns:40px 1fr auto;align-items:start;width:100%;gap:14px;padding:13px 26px;color:var(--sub);font-size:14px;line-height:1.5;animation:ttReveal .34s cubic-bezier(.2,.8,.3,1) both}
.ttActivity .actRow:hover,.ttActivity .actHead button:hover{background:var(--muted,#f8f9fb)}
.ttActivity .actRow b{color:var(--card-foreground,#191a21);font-weight:550}
.ttActivity .actRow small{display:block;font-size:13px;margin-top:3px}
.ttActivity time{font-size:12px;font-variant-numeric:tabular-nums;color:var(--sub);transition:color .22s}
.ttActivity time[data-new=true]{color:var(--link);font-weight:600}
.ttActivity time:before{content:"";display:inline-block;width:6px;height:6px;border-radius:50%;margin:0 6px 2px 0;background:var(--link);transform:scale(0);transition:transform .27s ease}
.ttActivity time[data-new=true]:before{transform:scale(1)}
.ttActivity .orb{position:relative;width:39px;aspect-ratio:1;border-radius:50%;margin-top:2px;box-shadow:inset 1px 2px 4px #fff9,inset 0 -4px 8px #1113}
.ttActivity .orb svg{position:absolute;bottom:-3px;right:-4px;background:var(--card,white);padding:4px;border-radius:50%;color:inherit;box-shadow:0 1px 3px #0002}
.ttActivity .actDetail{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.ttActivity .actDetail>span{overflow:hidden}
.ttActivity [aria-expanded=true] .actDetail{grid-template-rows:1fr}
.ttActivity .actDetail small{display:flex;align-items:center;gap:5px;padding-top:6px;color:var(--link)}
.ttActivity .actList{padding-bottom:14px}
@keyframes ttReveal{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
@container(max-width:490px){.ttActivity .actHead,.ttActivity .actTab,.ttActivity .actRow,.ttActivity .actLabel{padding-inline:13px;gap:7px}.ttActivity .actRow{font-size:13px;grid-template-columns:32px 1fr auto}.ttActivity .orb{width:28px}.ttActivity .actTabs button{font-size:11px}.ttActivity .actHead button{padding:7px;font-size:12px}.ttActivity .actHead{font-size:16px}.ttActivity .actRow small{font-size:12px}}
@container(max-width:312px){.ttActivity .actRow{grid-template-columns:32px 1fr}.ttActivity time{grid-column:2}.ttActivity .actHead button{margin-left:0}.ttActivity .actTabs{grid-template-columns:auto auto;gap:4px}.ttActivity .actTabs:before{display:none}.ttActivity .actTabs button[aria-pressed=true]{background:var(--card,#fff);border-radius:7px}}
@media(prefers-reduced-motion:reduce){.ttActivity *,.ttActivity *:before{animation:none!important;transition:none!important}}
`}</style>
      <div className="actHead">
        Activity{" "}
        <span aria-live="polite" key={unread.length}>
          {unread.length ? unread.length + " unread" : "All read"}
        </span>
        {restore.length ? (
          <button
            type="button"
            onClick={() => {
              set(restore);
              remember([]);
            }}
          >
            <Undo2 size={15} />
            Undo
          </button>
        ) : (
          unread.length > 0 && (
            <button
              type="button"
              onClick={() => {
                remember(unread);
                set([]);
              }}
            >
              <CheckCheck size={16} />
              Mark all read
            </button>
          )
        )}
      </div>
      <div className="actTab">
        <div
          className="actTabs"
          style={{ "--offset": tab * 100 + "%" } as React.CSSProperties}
        >
          {filters.map((label, i) => (
            <button
              type="button"
              key={label}
              aria-pressed={tab === i}
              onClick={() => {
                select(i);
                open(-1);
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="actList" key={tab}>
        {["Today", "Yesterday"].map((day, d) => (
          <div key={day}>
            <div className="actLabel">{day}</div>
            {events.map(([who, verb, title, body, time, kind, a, b], i) => {
              if (Math.floor(i / 3) !== d || (tab && kind !== tab)) return null;
              const Icon = [MessageSquare, GitBranch, FileText][kind - 1];
              return (
                <button
                  className="actRow"
                  key={title}
                  style={{ animationDelay: (tab ? d : i) * 33 + "ms" }}
                  type="button"
                  aria-expanded={expanded === i}
                  onClick={() => {
                    set(unread.filter((n) => n !== i));
                    open(expanded === i ? -1 : i);
                  }}
                >
                  <span
                    className="orb"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 22%,white,transparent 41%), radial-gradient(ellipse at 82% 63%," +
                        a +
                        " 6%,transparent 60%), linear-gradient(145deg," +
                        a +
                        "," +
                        b +
                        " 65%,#ffdfab)",
                    }}
                  >
                    <Icon size={20} />
                  </span>
                  <span>
                    <b>{who}</b> {verb} <b>{title}</b>
                    <small>{body}</small>
                    <span className="actDetail">
                      <span>
                        <small>
                          {
                            [
                              "Checkout · Design review",
                              "Pricing · Release notes",
                              "Brand · Shared folder",
                              "Signup · Design review",
                              "Components · Changelog",
                              "Checkout · Research",
                            ][i]
                          }
                        </small>
                      </span>
                    </span>
                  </span>
                  <time
                    data-new={unread.includes(i)}
                    aria-label={(unread.includes(i) ? "Unread, " : "") + time}
                  >
                    {time}
                  </time>
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
