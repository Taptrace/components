"use client";
import { useState } from "react";

function Stage({
  brand,
  heading,
  color,
  children,
}: {
  brand: string;
  heading: string;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="ttmotion"
      style={{ "--ink": color } as React.CSSProperties}
    >
      <style>{`
.ttmotion{box-sizing:border-box;isolation:isolate;position:relative;text-align:left;width:min(100%,440px);margin:auto;padding:clamp(14px,5%,26px);background:var(--card, white);color:var(--card-foreground, #15161b);border-radius:var(--radius, 25px);box-shadow:0 20px 45px #14223a17,0 1px 4px #1224390c;font:500 14px/1.4 var(--font-sans, system-ui);overflow:hidden}
.ttmotion *{box-sizing:border-box}
.ttmotion header{display:flex;align-items:center;gap:8px;position:static;background:none;padding:0;border:none;font:600 11px monospace;letter-spacing:2px;text-transform:uppercase;color:var(--foreground, var(--ink))}
.ttmotion header:before{content:"";width:13px;height:13px;border:4px double;border-radius:50%}
.ttmotion h3{font:650 clamp(22px,4vw,29px)/1.1 var(--font-sans, system-ui);letter-spacing:-.045em;margin:12px 0 18px;color:inherit}
.ttmotion .scene{position:relative;isolation:isolate;overflow:hidden;border-radius:18px;display:grid;place-items:center;height:210px;background:linear-gradient(145deg,color-mix(in srgb,var(--ink) 6%,white),color-mix(in srgb,var(--ink) 22%,white));color:var(--ink)}
.ttmotion .scene *{transition:transform .65s cubic-bezier(.2,.8,.18,1),opacity .4s,background .4s}
.ttmotion .row{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.ttmotion button{appearance:none;cursor:pointer;flex:1 1 auto;border:0;min-height:44px;background:var(--muted, #f2f3f6);color:var(--foreground, #20232b);padding:10px 12px;border-radius:var(--radius, 13px);font:600 14px var(--font-sans, system-ui);transition:transform .2s,background .25s}
.ttmotion button[aria-pressed=true],.ttmotion button.primary{color:var(--primary-foreground, white);background:var(--primary, var(--ink))}
.ttmotion button:active{transform:scale(.96)}
.ttmotion button:focus-visible{outline:3px solid #3764fe;outline-offset:2px}
.ttmotion output{display:block;margin:16px 0 10px;min-height:40px;line-height:1.45;color:var(--foreground, #444957)}
.ttmotion .pop{animation:ttmPop .46s cubic-bezier(.22,1.55,.32,1) both}
@keyframes ttmPop{from{opacity:0;transform:translateY(8px) scale(.88)}}
@media(prefers-reduced-motion:reduce){.ttmotion *,.ttmotion .scene *,.ttmotion .pop{animation:none!important;transition:none!important}}

.ttmotion :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.ttmotion,.ttmotion *,.ttmotion *::before,.ttmotion *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`}</style>
      <header>{brand}</header>
      <h3>{heading}</h3>
      {children}
    </section>
  );
}

export default function ExpandMotion(){
 const [open,set]=useState(false)
 return <section className="ttBillFx"><style>{`
.ttBillFx{max-width:360px;margin:auto;background:var(--card,white);color:var(--card-foreground,#18191f);padding:20px;border:1px solid var(--border,#e7e8ec);border-radius:var(--radius,20px);box-shadow:0 10px 42px #1111;font-size:15px}
.ttBillFx button,.ttBillFx p{display:flex;align-items:center;justify-content:space-between;gap:10px}.ttBillFx button{cursor:pointer;color:inherit;width:100%;background:none;border:0;font:inherit;font-weight:600;padding:0;min-height:44px}
.ttBillFx b{margin-left:auto;font-size:21px}.ttBillFx i{width:9px;height:9px;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .3s}
.ttBillFx div{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .38s cubic-bezier(.2,.9,.3,1),opacity .3s}
.ttBillFx [aria-expanded=true]+div{grid-template-rows:1fr;opacity:1}.ttBillFx [aria-expanded=true] i{transform:rotate(225deg)}.ttBillFx article{overflow:hidden}.ttBillFx p{margin:12px 0}
@media(prefers-reduced-motion:reduce){.ttBillFx div,.ttBillFx i{transition:none}}
`}</style><button type="button" aria-expanded={open} onClick={()=>set(!open)}>Total<b>$52.00</b><i/></button><div aria-hidden={!open}><article><p>House blend × 2<span>$48.00</span></p><p>Delivery<span>$4.00</span></p></article></div></section>
}

