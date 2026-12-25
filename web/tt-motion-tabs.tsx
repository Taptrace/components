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

export default function TabsMotion(){
 const [at,pick]=useState(0)
 const sets=[[25,53,42,75,80,61,95],[51,80,63,27,70,94,75],[21,32,51,41,65,71,100]]
 return <section className="ttPeriodFx"><style>{`
.ttPeriodFx{max-width:394px;margin:auto;padding:22px;border-radius:var(--radius,21px);background:var(--card,white);color:var(--card-foreground,#18191f);border:1px solid var(--border,#e7e8ec);box-shadow:0 10px 42px #1111}
.ttPeriodFx nav{position:relative;padding:4px;display:flex;background:var(--muted,#f0f1f4);border-radius:15px}
.ttPeriodFx button{cursor:pointer;flex:1;color:inherit;border:none;background:none;font:inherit;position:relative;min-height:40px;padding:0}
.ttPeriodFx i{position:absolute;width:calc((100% - 8px)/3);inset:4px auto 4px 4px;background:var(--card,#fff);border-radius:11px;box-shadow:0 1px 5px #151a301a;transition:transform .4s cubic-bezier(.18,.95,.25,1.07)}
.ttPeriodFx div{display:flex;align-items:flex-end;gap:3%;height:122px}
.ttPeriodFx span{flex:1;height:100%;border-radius:7px;background:var(--primary,#335afa);transform-origin:bottom;transition:transform .48s cubic-bezier(.2,.8,.3,1)}
.ttPeriodFx output{display:block;margin:24px 0 18px;font-weight:600;font-size:23px;letter-spacing:-.04em}
@media(prefers-reduced-motion:reduce){.ttPeriodFx i,.ttPeriodFx span{transition:none}}
`}</style><nav aria-label="Sales period"><i style={{transform:'translateX('+at*100+'%)'}}/>{['Week','Month','Year'].map((name,i)=><button type="button" key={name} aria-pressed={i===at} onClick={()=>pick(i)}>{name}</button>)}</nav><output>{['$2,140','$8,610','$94,830'][at]} in sales</output><div aria-hidden="true">{sets[at].map((h,i)=><span key={i} style={{transform:'scaleY('+h/100+')',transitionDelay:i*22+'ms'}}/>)}</div></section>
}
