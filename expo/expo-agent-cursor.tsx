import {useEffect,useState,useRef,type ReactNode} from 'react'
import {View,Text,Pressable,AccessibilityInfo,useColorScheme} from 'react-native'
import Svg,{Path,Rect,Circle,Text as Label} from 'react-native-svg'
const entries:Record<string,string[]> = {"agent-cursor":["Editing cursor","Draft · 7 words","Edited · 4 words","Simplify","Restore","","","#2659d6"]}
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
case "agent-cursor": {
box(24,22,292,151,13,paper)
txt(44,53,'Notes   /   Welcome',12,muted,'start')
box(42,70,249-82*p,29,5,accent,.16)
txt(46,90,p<.45?'Get started with your very first draft':'Start your first draft',15,ink,'start')
seq(2,i=>box(45,111+i*19,205-i*46,7,3,soft))
const x=277-110*p
path('M'+x+' 89 l4 23 6 -7 10 -2 Z',accent,paper,1.6)
badge(x-12,127,'Editor',1)

break;}
}
return nodes
}
export default function Screen(){
const id="agent-cursor"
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
