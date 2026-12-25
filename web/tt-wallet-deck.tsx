"use client";
import { useState } from "react";
import { Check, ChevronRight, Snowflake, Wifi } from "lucide-react";

export type WalletCard = {
  name: string;
  lastFour: string;
  ink: string;
  frozen: boolean;
  spent: number;
  limit: number;
};
export const sampleCards: WalletCard[] = [
  {
    name: "Everyday",
    lastFour: "3205",
    ink: "#1b3154",
    frozen: false,
    spent: 320,
    limit: 800,
  },
  {
    name: "Travel",
    lastFour: "3206",
    ink: "#113e36",
    frozen: false,
    spent: 238,
    limit: 1100,
  },
  {
    name: "Studio",
    lastFour: "3207",
    ink: "#682d24",
    frozen: false,
    spent: 165,
    limit: 650,
  },
];
export default function WalletDeck({
  cards = sampleCards,
  selection = 0,
  defaultIndex = 0,
  onSelect,
  onDefault,
  onManage,
}: {
  cards?: WalletCard[];
  selection?: number;
  defaultIndex?: number;
  onSelect?: (index: number) => void;
  onDefault?: (index: number) => void;
  onManage?: (index: number) => void;
}) {
  const [index, select] = useState(selection),
    [primary, save] = useState(defaultIndex);
  const active = cards[index] ? index : 0,
    card = cards[active];
  if (!card) return <p role="status">No cards available</p>;
  return (
    <div className="ttmotion fdwallet">
      <style>{css}</style>
      <div className="fdhead">
        <strong>My cards</strong>
        <span>
          {active + 1} / {cards.length}
        </span>
      </div>
      <div className="fdcolumns">
        <div className="fddeck" aria-hidden="true">
          {cards.map((c, i) => {
            const depth = (i - active + cards.length) % cards.length;
            return (
              <div
                key={c.lastFour}
                className="fdplastic"
                style={
                  {
                    "--ink": c.ink,
                    transform:
                      "translateY(" +
                      -depth * 8 +
                      "%) scale(" +
                      (1 - depth * 0.055) +
                      ")",
                    zIndex: cards.length - depth,
                    opacity: depth > 2 ? 0 : 1,
                  } as React.CSSProperties
                }
              >
                <svg viewBox="0 0 340 210" fill="none">
                  {Array.from({ length: 64 }, (_, i) => (
                    <path
                      key={i}
                      stroke="currentColor"
                      strokeWidth=".7"
                      d={`M ${-160 + i * 5} 235 C ${-30 + i * 5} ${-170 + i * 8}, ${130 + i * 2.5} ${425 - i * 8}, ${310 + i * 2.5} -40`}
                    />
                  ))}
                </svg>
                <b>Forma</b>
                <Wifi size={19} />
                <i className="fdchip" />
                <i className="fdseal" />
                <span>•••• &nbsp;{c.lastFour}</span>
                {c.frozen && (
                  <em>
                    <Snowflake size={17} />
                    Frozen
                  </em>
                )}
              </div>
            );
          })}
        </div>
        <div className="fdchoices">
          <div className="fdoptions">
            {cards.map((c, i) => (
              <button
                key={c.lastFour}
                type="button"
                aria-pressed={i === active}
                onClick={() => {
                  select(i);
                  onSelect?.(i);
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
          <output>
            {active === primary ? "Default card" : "Preview only"} · ••••{" "}
            {card.lastFour}
          </output>
          <div className="fdmoney">
            <div>
              <span>{card.frozen ? "Card frozen" : "Left this month"}</span>
              <b>${card.limit - card.spent}</b>
            </div>
            <div>
              <span>Monthly limit</span>
              <b>${card.limit}</b>
            </div>
          </div>
          <div className="fdmeter">
            <i
              style={{
                width: Math.min(100, (100 * card.spent) / card.limit) + "%",
                background: card.ink,
              }}
            />
          </div>
          <div className="fdfoot">
            <button
              type="button"
              disabled={primary === active || card.frozen}
              onClick={() => {
                save(active);
                onDefault?.(active);
              }}
            >
              {primary === active ? (
                <>
                  <Check size={15} />
                  Default
                </>
              ) : (
                "Set default"
              )}
            </button>
            {onManage && (
              <button
                className="fdgo"
                type="button"
                onClick={() => onManage(active)}
              >
                Manage card
                <ChevronRight size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
const css = `
.ttmotion.fdwallet{width:min(100%,800px);margin:auto;container-type:inline-size;padding:clamp(16px,4%,25px);border:1px solid var(--border, #e2e4e8);box-sizing:border-box;border-radius:var(--radius, 21px);box-shadow:0 14px 44px -22px #10183030;background:var(--card, #fff);color:var(--card-foreground, #161719);letter-spacing:-.025em;font:14px/1.35 var(--font-sans, Inter,system-ui,sans-serif);text-align:left}
.fdwallet *{box-sizing:border-box}
.fdwallet :is(.fdhead,.fdmoney,.fdfoot,.fdoptions,button,em){display:flex;justify-content:space-between;align-items:center;gap:6px}
.fdwallet .fdhead strong{font-size:21px;letter-spacing:-.04em;font-weight:590}
.fdwallet .fdhead span,.fdwallet .fdmoney span{color:var(--muted-foreground, #73757c);font-size:12px}
.fdwallet .fddeck{position:relative;isolation:isolate;aspect-ratio:340/210;margin:16% auto 7%;width:90%}
.fdwallet .fdplastic{position:absolute;inset:0;overflow:hidden;border-radius:5% / 8%;box-shadow:0 9px 16px -8px #18213166,inset 0 1px #fff7;background:linear-gradient(115deg,var(--ink) 16%,transparent 128%),#bfcad0;color:white;transition:transform .45s cubic-bezier(.19,.8,.18,1),opacity .25s}
.fdwallet .fdplastic>*{position:absolute}
.fdwallet .fdplastic svg:first-child{inset:0;width:100%;color:#e6faff99}
.fdwallet .fdplastic b{top:8%;left:7%;letter-spacing:-.075em;font-size:7.7cqw;font-weight:560}
.fdwallet .fdplastic svg:nth-of-type(2){top:13%;right:7%;transform:rotate(90deg)}
.fdwallet .fdplastic span{bottom:12%;left:7%;font:4.6cqw monospace;letter-spacing:.1em}
.fdwallet .fdplastic em{inset:0;font:600 15px var(--font-sans, system-ui);justify-content:center;background:#cfe8ffbc;color:var(--foreground, #11253b);backdrop-filter:blur(3px)}
.fdwallet .fdoptions{border-radius:var(--radius, 10px);background:var(--muted, #f2f3f5);padding:3px;gap:0}
.fdwallet button{cursor:pointer;min-width:0;flex:1;padding:0 3px;min-height:42px;justify-content:center;background:var(--card, white);color:var(--foreground, #1b1d22);border:1px solid var(--border, #dedfe3);border-radius:var(--radius, 10px);letter-spacing:-.02em;font:550 13px/1.2 var(--font-sans, system-ui)}
.fdwallet .fdoptions button{min-height:34px;background:none;border:0;color:var(--muted-foreground, #5e626b);font-size:clamp(11px,4cqw,13px);border-radius:var(--radius, 8px)}
.fdwallet .fdoptions button[aria-pressed=true]{background:var(--card, white);color:var(--foreground, #111);box-shadow:0 1px 4px #2526391c}
.fdwallet output{display:block;text-align:center;font-size:12px;color:var(--muted-foreground, #5d616b);margin:9px 0 21px}
.fdwallet .fdmoney div:last-child{text-align:right}
.fdwallet .fdmoney b{display:block;font-weight:570;font-size:18px;font-variant-numeric:tabular-nums}
.fdwallet .fdmeter{height:5px;background:var(--muted, #edeff3);border-radius:var(--radius, 9px);margin:11px 0 21px}
.fdwallet .fdmeter i{display:block;border-radius:inherit;height:100%;transition:width .35s}
.fdwallet .fdgo{background:#191a1d;color:white;flex:1.3;border-color:transparent}
.fdwallet button:disabled{color:var(--muted-foreground, #6c727b);cursor:default}
.fdwallet button:enabled:hover{filter:brightness(.94)}
.fdwallet .fddeck{container-type:inline-size}
.fdwallet .fdchip{width:12%;height:14%;left:7%;top:43%;border-radius:15%;background:linear-gradient(90deg,transparent 31%,#998d6c 32% 33%,transparent 34% 66%,#998d6c 67% 68%,transparent 69%),linear-gradient(0deg,#e9debf 32%,#998d6c 33% 34%,#ede3c4 35% 65%,#998d6c 66% 67%,#e9debf 68%)}
.fdwallet .fdseal{right:7%;bottom:11%;width:9%;aspect-ratio:1;background:#ffffffbc;box-shadow:-6cqw 0 #ffffff91;border-radius:50%}
.fdwallet .fdcolumns button,.fdwallet .fdplastic em{justify-content:center}
@container(min-width:550px){.fdwallet .fdcolumns{display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:6%;padding:12px 0}.fdwallet .fddeck{width:100%;margin:15% 0 5%}}
@media(prefers-reduced-motion:reduce){.fdwallet .fdplastic,.fdwallet .fdmeter i{transition:none}}
`;
