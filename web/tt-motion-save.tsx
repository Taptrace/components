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

export default function SaveMotion(){
 const [saved,save]=useState(false);
 return <div style={{padding:48,textAlign:"center"}}><style>{`
.ttSaveFx{display:inline-flex;position:relative;align-items:center;justify-content:center;gap:12px;min-width:146px;padding:16px 20px;font:600 17px system-ui;border-radius:18px;background:var(--card,#fff);border:1px solid var(--border,#ddd);color:var(--card-foreground,#222);box-shadow:0 5px 12px #1023470a;cursor:pointer}
.ttSaveFx[aria-pressed=true]{color:var(--primary,#1f52de)}.ttSaveFx[aria-pressed=true] svg{animation:savePop .48s ease-out}
.ttSaveFx i{position:absolute;left:50%;top:50%;pointer-events:none;width:6px;height:9px;border-radius:6px;animation:saveSpray .62s ease-out both}
@keyframes saveSpray{0%{opacity:0;transform:rotate(var(--a)) translateY(28px)}22%{opacity:1}100%{opacity:0;transform:rotate(var(--a)) translateY(110px) scale(.5)}}
@keyframes savePop{30%{transform:scale(.65)}60%{transform:scale(1.26) rotate(-10deg)}}
@media(prefers-reduced-motion:reduce){.ttSaveFx i{display:none}.ttSaveFx[aria-pressed=true] svg{animation:none}}
`}</style><button type="button" className="ttSaveFx" aria-pressed={saved} onClick={()=>save(!saved)}><svg width="21" height="23" viewBox="0 0 21 23"><path d="M3 21V5Q3 2 6 2H15Q18 2 18 5V21L10.5 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill={saved?"currentColor":"none"}/></svg>{saved?'Saved':'Save'}{saved&&Array.from({length:14},(_,i)=><i key={i} style={{'--a':i*360/14+'deg',background:['#408cff','#10b59c','#ffa647'][i%3]} as React.CSSProperties}/>)}</button></div>
}

