"use client";
import { useState, useRef } from "react";
import { Check, Users, Eye, Pencil, Building2, RotateCcw } from "lucide-react";

type Role = "Viewer" | "Editor";
type Invitation = { workspace: string; email: string; role: Role };
type Props = {
  start?: number;
  onStep?: (step: number) => void;
  onInvite?: (invite: Invitation) => Promise<void>;
};

export default function Team({ start = 2, onStep, onInvite }: Props) {
  const [step, setStep] = useState(start);
  const [workspace, setWorkspace] = useState(start ? "Forma Studio" : "");
  const [email, setEmail] = useState(start ? "maya@example.com" : "");
  const [role, setRole] = useState<Role>("Viewer");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const go = (index: number) => {
    setStep(index);
    setError("");
    onStep?.(index);
    requestAnimationFrame(() => title.current?.focus());
  };
  const send = async () => {
    if (busy || done) return;
    setBusy(true);
    setError("");
    try {
      await onInvite?.({ workspace: workspace.trim(), email: email.trim(), role });
      setDone(true);
    } catch {
      setError("Invitation failed. Check the address and try again.");
    } finally { setBusy(false); }
  };
  const steps = ["Workspace", "Access", "Review"];
  const initial = workspace.trim().slice(0,1).toUpperCase() || "F";
  const detail = role === "Viewer" ? "Can view files and leave comments." : "Can create, edit and delete files.";
  return <div className="tteam">
    <style>{css}</style>
    <section>
      <header><span><Building2 size={17}/> Forma</span><small>{onInvite ? "Team setup" : "Preview · No email sent"}</small></header>
      <div className="ttprogress">{steps.map((label,i)=><span key={label} aria-current={i===step?"step":undefined} className={i<=step?"on":""}>{label}</span>)}</div>
      <h2 tabIndex={-1} ref={title}>{done ? (onInvite ? "Invitation sent" : "Invitation preview") : ["Invite a teammate","Choose their access","Check the invitation"][step]}</h2>
      {step===0 ? <form onSubmit={e=>{e.preventDefault();if(!workspace.trim())return setError("Enter a workspace name.");go(1)}}>
        <label>Workspace<input required maxLength={44} value={workspace} placeholder="Forma Studio" onChange={e=>setWorkspace(e.target.value)}/></label>
        <label>Work email<input type="email" required maxLength={160} value={email} autoComplete="off" placeholder="maya@example.com" onChange={e=>setEmail(e.target.value)}/></label>
        <button className="primary">Choose access</button>
      </form> : <>
        <div className="person"><span>{initial}</span><div><b>{workspace.trim()}</b><small>{email}</small></div></div>
        {step===1 ? <>
          {(["Viewer","Editor"] as const).map(r=><button key={r} className="role" aria-pressed={r===role} onClick={()=>setRole(r)}>
          {r==="Viewer"?<Eye size={19}/>:<Pencil size={19}/>}<span><b>{r}</b><small>{r==="Viewer"?"View files and comment":"Create, edit and delete files"}</small></span>{role===r&&<Check size={17}/>}</button>)}
          <button className="primary" onClick={()=>go(2)}>Review invitation</button>
          <button onClick={()=>go(0)}>Back to details</button>
        </> : <>
          <div className="policy"><Users size={18}/><div><b>{role}</b><small>{detail}</small></div></div>
          {done ? <><p role="status">{onInvite?"Check your pending invitations.":"Preview complete. No invitation was sent."}</p><button onClick={()=>{setDone(false);setWorkspace("");setEmail("");setRole("Viewer");go(0)}}><RotateCcw size={16}/>Start again</button></> :
          <><button disabled={busy} className="primary" onClick={send}>{busy?"Sending…":onInvite?"Send invitation":"Confirm preview"}</button>
          <button disabled={busy} onClick={()=>go(1)}>Change access</button></>}
        </>}
      </>}
      {error && <p role="alert">{error}</p>}
    </section>
  </div>;
}
const css = `
.tteam{container-type:inline-size;color:var(--card-foreground, #172524);font:14px/1.4 var(--font-sans, system-ui);background:var(--card, #fff);border-radius:var(--radius, 20px);text-align:left}
.tteam *{box-sizing:border-box;min-width:0;overflow-wrap:anywhere}
.tteam section{margin:auto;padding:clamp(15px,5cqw,36px);max-width:690px}
.tteam header,.tteam header span,.tteam button,.tteam .person,.tteam .policy{display:flex;gap:10px;align-items:center}
.tteam header{justify-content:space-between;flex-wrap:wrap}.tteam header span{font-weight:750;font-size:17px;letter-spacing:-.05em}
.tteam .ttprogress{display:flex;gap:6px;margin:23px 0}.tteam .ttprogress span{flex:1;border-top:3px solid var(--border, #e6eaea);padding-top:6px;font-size:11px;color:var(--muted-foreground, #68716f)}
.tteam .ttprogress span.on{border-color:#156052;color:var(--foreground, #14584a)}
.tteam h2{font:650 clamp(21px,5cqw,30px)/1.14 var(--font-sans, system-ui);letter-spacing:-.05em;margin:0 0 18px}
.tteam label,.tteam small{display:block;font-size:13px}.tteam small{color:var(--muted-foreground, #50635e)}.tteam label{font-weight:600}
.tteam input,.tteam button{width:100%;border:1px solid var(--border, #d9e2df);background:var(--card, white);color:inherit;font:inherit;padding:12px;border-radius:var(--radius, 12px);min-height:44px}
.tteam input{margin:6px 0 16px;font-weight:400;font-size:16px}
.tteam button{justify-content:center;cursor:pointer;font-weight:600;margin-top:8px}
.tteam .primary{background:var(--primary, #104b40);color:var(--primary-foreground, white);border:none;margin-top:18px}
.tteam .person,.tteam .policy{padding:16px;background:var(--muted, #f3f6f4);border-radius:var(--radius, 14px);margin-bottom:14px}
.tteam .person>span{display:grid;place-items:center;color:#e1f7cb;background:#194539;border-radius:var(--radius, 13px);font:italic 26px Georgia;width:46px;height:46px;flex:none}
.tteam button.role{justify-content:flex-start;text-align:left}.tteam .role span{flex:1}.tteam .role small{font-weight:400}
.tteam button[aria-pressed=true]{background:var(--muted, #f0faf6);border-color:#156052;box-shadow:inset 0 0 0 1px #156052}
.tteam button:hover{filter:brightness(.96)}.tteam svg{flex:none}.tteam :focus-visible{outline:3px solid #386bf5;outline-offset:2px}
.tteam [role=alert]{color:var(--foreground, #a12332)}.tteam button:disabled{opacity:.7;cursor:wait}
@container(min-width:530px){.tteam form{display:grid;grid-template-columns:1fr 1fr;gap:12px}.tteam form button{grid-column:1/-1}}

.tteam :focus-visible{outline-color:var(--ring,Highlight)}
@media(prefers-reduced-motion:reduce){.tteam,.tteam *,.tteam *::before,.tteam *::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}
`;
