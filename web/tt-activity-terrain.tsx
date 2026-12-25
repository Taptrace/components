"use client";
import {useEffect,useState,useRef,type ReactNode} from 'react'

const entries:Record<string,string[]> = {"activity-terrain":["Activity terrain","This week · 184 edits","Last week · 132 edits","Last week","This week","","","#5245d9"]}
function paint(id:string,p:number,accent:string,denied:boolean){
const ink='#172037',muted='#566278',paper='#ffffff',soft='#dfe5ef'
const nodes:ReactNode[]=[]
const seq=(n:number,fn:(i:number)=>any)=>Array.from({length:n},(_,i)=>fn(i))
const mix=(t:number)=>'rgb('+seq(3,i=>Math.round(238+(parseInt(accent.slice(i*2+1,i*2+3),16)-238)*t)).join(',')+')'
const points=(a:number[][])=>'M'+a.map(([x,y])=>x+' '+y).join(' L')
const path=(d:string,fill:string,stroke='none',strokeWidth=0,opacity=1)=>nodes.push(<path key={nodes.length} {...{d,fill,stroke,strokeWidth,opacity}} strokeLinecap="round" strokeLinejoin="round"/>)
const segment=(x:number,y:number,u:number,v:number,c:string,w:number,o=1)=>path('M'+x+' '+y+' L'+u+' '+v,'none',c,w,o)
const box=(x:number,y:number,width:number,height:number,rx:number,fill:string,opacity=1)=>nodes.push(<rect key={nodes.length} {...{x,y,width,height,rx,fill,opacity}}/>)
const dot=(cx:number,cy:number,r:number,fill:string,opacity=1)=>nodes.push(<circle key={nodes.length} {...{cx,cy,r,fill,opacity}}/>)
const ring=(cx:number,cy:number,r:number,stroke:string,strokeWidth:number,opacity=1)=>nodes.push(<circle key={nodes.length} {...{cx,cy,r,stroke,strokeWidth,opacity}} fill="none"/>)
const txt=(x:number,y:number,label:string,fontSize:number,fill=ink,textAnchor:'start'|'middle'|'end'='middle',opacity=1)=>nodes.push(<text key={nodes.length} {...{x,y,fill,fontSize,textAnchor,opacity}} fontWeight="600">{label}</text>)
const badge=(x:number,y:number,label:string,opacity:number)=>{box(x-44,y-14,88,28,14,ink,opacity);txt(x,y+4,label,12,paper,'middle',opacity)}
switch(id){
case "activity-terrain": {
for(let j=0;j<19;j++){
 const y=46+j*6
 const line=seq(101,i=>{const a=i/100;return [17+a*306,y-((36+14*p)*Math.exp(-(((a-.31-.34*p)*7)**2+((j-10)/6)**2))+22*Math.exp(-(((a-.76+.6*p)*10)**2+((j-6)/4)**2)))*(1+.08*Math.cos(a*53+j*.8))+3*Math.sin(i*.13+j*.41)]})
 path(points(line)+' L323 166 H17 Z',mix(j/20),ink,0.65)
}
seq(7,i=>txt(32+i*46,187,'MTWTFSS'[i],11,muted))

break;}
}
return nodes
}
export default function Screen(){
const id="activity-terrain"
const [name,before,after,action,reverse,alt,negative,accent]=entries[id]
const [step,set]=useState(0)
const [progress,show]=useState(0)
const pos=useRef(0)
const [reduce,prefer]=useState(true)
useEffect(()=>{const q=window.matchMedia('(prefers-reduced-motion: reduce)');const sync=()=>prefer(q.matches);sync();q.addEventListener('change',sync);return ()=>q.removeEventListener('change',sync)},[])
useEffect(()=>{
 const target=step===1?1:0, start=pos.current
 const update=(v:number)=>{pos.current=v;show(v)}
 if(reduce||start===target){update(target);return}
 let frame=0, first=0
 function tick(t:number){
 first ||= t
 const u=Math.min(1,(t-first)/620)
 update(start+(target-start)*(.5-.5*Math.cos(Math.PI*u)))
 if(u<1)frame=requestAnimationFrame(tick)
 }
 frame=requestAnimationFrame(tick)
 return ()=>cancelAnimationFrame(frame)
},[step,reduce])
const status=[before,after,negative][step],label=step?reverse:action
const graphic=paint(id,progress,accent,step===2)
const toggle=()=>set(step?0:1)

return <article data-motion={id} style={{boxSizing:'border-box',width:'100%',maxWidth:480,margin:'auto',padding:16,borderRadius:26,background:'var(--card,#fff)',color:'var(--card-foreground,#171b2a)',border:'1px solid var(--border,#e6e7ec)',boxShadow:'0 16px 40px -20px #17203730',textAlign:'left'}}>
<div style={{borderRadius:16,overflow:'hidden',background:'linear-gradient(145deg,'+accent+'08,'+accent+'20) ,white'}}>
<svg viewBox="0 0 340 200" width="100%" aria-hidden="true" style={{display:'block',fontFamily:'system-ui,sans-serif'}}>{graphic}</svg></div>
<div style={{padding:'18px 5px 16px'}}><strong style={{fontSize:20,letterSpacing:'-.04em'}}>{name}</strong>
<div role="status" style={{fontSize:14,marginTop:5,opacity:.75}}>{status}</div></div>
<div style={{display:'flex',gap:8}}>
{alt&&!step?<button type="button" onClick={()=>set(2)} style={{minHeight:46,padding:'0 18px',background:'transparent',color:'inherit',borderRadius:13,border:'1px solid #939dac',cursor:'pointer'}}>{alt}</button>:null}
<button type="button" onClick={toggle} style={{flex:1,border:0,borderRadius:13,minHeight:46,background:'var(--primary,'+accent+')',color:'var(--primary-foreground,white)',fontWeight:600,fontSize:15,cursor:'pointer'}}>{step===2?'Review again':label}</button>
</div></article>
}
