import {useEffect,useState,useRef,type ReactNode} from 'react'
import {View,Text,Pressable,AccessibilityInfo,useColorScheme} from 'react-native'
import Svg,{Path,Rect,Circle,Text as Label} from 'react-native-svg'
const entries:Record<string,string[]> = {"agent-approvals":["Permission request","Waiting for your decision","Change approved","Approve once","Revoke","Deny","Access denied","#126857"]}
function paint(id:string,p:number,accent:string,denied:boolean){
const ink='#172037',muted='#566278',paper='#ffffff',soft='#dfe5ef'
const nodes:ReactNode[]=[]
const seq=(n:number,fn:(i:number)=>any)=>Array.from({length:n},(_,i)=>fn(i))
const mix=(t:number)=>'rgb('+seq(3,i=>Math.round(238+(parseInt(accent.slice(i*2+1,i*2+3),16)-238)*t)).join(',')+')'
const points=(a:number[][])=>'M'+a.map(([x,y])=>x+' '+y).join(' L')
const path=(d:string,fill:string,stroke='none',strokeWidth=0,opacity=1)=>nodes.push(<Path key={nodes.length} {...{d,fill,stroke,strokeWidth,opacity}} strokeLinecap="round" strokeLinejoin="round"/>)
const segment=(x:number,y:number,u:number,v:number,c:string,w:number,o=1)=>path('M'+x+' '+y+' L'+u+' '+v,'none',c,w,o)
const box=(x:number,y:number,width:number,height:number,rx:number,fill:string,opacity=1)=>nodes.push(<Rect key={nodes.length} {...{x,y,width,height,rx,fill,opacity}}/>)
const dot=(cx:number,cy:number,r:number,fill:string,opacity=1)=>nodes.push(<Circle key={nodes.length} {...{cx,cy,r,fill,opacity}}/>)
const ring=(cx:number,cy:number,r:number,stroke:string,strokeWidth:number,opacity=1)=>nodes.push(<Circle key={nodes.length} {...{cx,cy,r,stroke,strokeWidth,opacity}} fill="none"/>)
const txt=(x:number,y:number,label:string,fontSize:number,fill=ink,textAnchor:'start'|'middle'|'end'='middle',opacity=1)=>nodes.push(<Label key={nodes.length} {...{x,y,fill,fontSize,textAnchor,opacity}} fontWeight="600">{label}</Label>)
const badge=(x:number,y:number,label:string,opacity:number)=>{box(x-44,y-14,88,28,14,ink,opacity);txt(x,y+4,label,12,paper,'middle',opacity)}
switch(id){
case "agent-approvals": {
box(40,29,260,140,17,paper)
txt(65,60,'pricing.tsx',16,ink,'start')
txt(270,60,'+1  −1',12,muted,'end')
box(53,79,234,31,6,'#ffe4e5',1-p*.8)
txt(66,99,'−   Try full project',13,'#973340','start',1-p*.8)
box(53,115-35*p,234,31,6,'#cef5df')
txt(66,135-35*p,'+   Preview project',13,'#115839','start')
badge(170,144,'Approved',p)
if(denied){box(50,73,240,82,10,paper);badge(170,114,'Denied',1)}

break;}
}
return nodes
}
export default function Screen(){
const id="agent-approvals"
const [name,before,after,action,reverse,alt,negative,accent]=entries[id]
const [step,set]=useState(0)
const [progress,show]=useState(0)
const pos=useRef(0)
const [reduce,prefer]=useState(true)
useEffect(()=>{let active=true;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(active)prefer(v)});const sub=AccessibilityInfo.addEventListener('reduceMotionChanged',prefer);return ()=>{active=false;sub.remove()}},[])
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

const dark=useColorScheme()==='dark',color=dark?'#fff':'#171b2a'
return <View style={{width:'100%',maxWidth:480,alignSelf:'center',padding:16,borderRadius:26,backgroundColor:dark?'#191b23':'white',borderWidth:1,borderColor:dark?'#313342':'#e6e7ec'}}>
<View style={{borderRadius:16,overflow:'hidden',backgroundColor:'white',aspectRatio:1.7}}>
<Svg width="100%" height="100%" viewBox="0 0 340 200"><Rect width="340" height="200" fill={accent} opacity={.09}/>{graphic}</Svg></View>
<Text style={{fontWeight:'700',fontSize:20,color,marginTop:18}}>{name}</Text>
<Text accessibilityLiveRegion="polite" style={{fontSize:14,marginTop:5,color,opacity:.78,marginBottom:16}}>{status}</Text>
<View style={{flexDirection:'row',gap:8}}>
{alt&&!step?<Pressable accessibilityRole="button" onPress={()=>set(2)} style={{justifyContent:'center',paddingHorizontal:16}}><Text style={{color}}>{alt}</Text></Pressable>:null}
<Pressable accessibilityRole="button" onPress={toggle} style={({pressed})=>({opacity:pressed?.75:1,flex:1,borderRadius:13,minHeight:48,alignItems:'center',justifyContent:'center',backgroundColor:accent})}><Text style={{color:'white',fontSize:15,fontWeight:'600'}}>{step===2?'Review again':label}</Text></Pressable>
</View></View>
}
