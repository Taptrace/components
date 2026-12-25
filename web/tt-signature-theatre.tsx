"use client";
import React, { useEffect, useRef, useState } from "react";
const seq = (n: number) => Array.from({ length: n }, (_, i) => i);
function type(text: string, x: number, y: number, size = 13, col = "#fff", anchor: "start" | "middle" | "end" = "start", bold = true) {
    return (<Label x={x} y={y} fontSize={size} fontWeight={bold ? "700" : "400"} fill={col} textAnchor={anchor}>
      {text}
    </Label>);
}
export function Scene({ id, v, opt, phase, playing, motion = false, }: {
    id: number;
    v: number;
    opt: number;
    phase: number;
    playing: boolean;
    motion?: boolean;
}) {
    const uid = React.useId().replace(/:/g, "");
    const [progress, stage] = React.useState(motion ? 0 : 1);
    React.useEffect(() => {
        if (!motion) {
            stage(1);
            return;
        }
        const begin = Date.now();
        let frame = 0;
        function tick() {
            const fraction = Math.min(1, (Date.now() - begin) / 680);
            stage(1 - (1 - fraction) ** 3);
            if (fraction < 1)
                frame = requestAnimationFrame(tick);
        }
        tick();
        return () => cancelAnimationFrame(frame);
    }, [motion, id, phase, 0]);
    const [angle, spin] = React.useState(0);
    React.useEffect(() => {
        if (!playing || !motion)
            return;
        const stamp = Date.now(), initial = angle;
        const timer = setInterval(() => spin(initial + (Date.now() - stamp) * 0.035), 50);
        return () => clearInterval(timer);
    }, [playing, motion]);
    let t = v / 100;
    function view() {
        return (<G>
        <Path d="M40 35 Q170 6 300 35" stroke="#f5ce9d" strokeWidth={3} fill="none"/>
        {type("STAGE", 170, 45, 10, "#ffdab0", "middle")}
        {seq(5).map((row) => (<G key={row}>
            {type("ABCDE"[row], 12, 77 + row * 32, 11, "#ffe4c9")}
            {seq(10).map((i) => (<Rect key={i} x={28 + i * 27 + (i > 4 ? 14 : 0)} y={62 + row * 32 - (i - 4.5) ** 2 * 0.44} width={21} height={20} rx={6} fill={row === opt && i === v
                        ? "#ffc980"
                        : taken(row, i)
                            ? "#543b47"
                            : "#bc7580"} rotation={(4.5 - i) * 3} origin={`${39 + i * 27},${72 + row * 32}`}/>))}
          </G>))}
        {type("ONE SEAT    /    STALLS", 170, 236, 10, "#efd9c4", "middle")}
      </G>);
    }
    return (<Svg width="100%" height="100%" viewBox="0 0 340 248">
      {view()}
    </Svg>);
}
export const taken = (r: number, i: number) => (i * 3 + r * 2) % 7 < 2;
export function Decision({ id, v, opt, done, ink, muted, edge, accent, }: {
    id: number;
    v: number;
    opt: number;
    done: boolean;
    ink: string;
    muted: string;
    edge: string;
    accent: string;
}) {
    const text = (str: string, size = 14, color = ink, bold = false) => (<Text style={{
            color,
            fontSize: size,
            lineHeight: Math.round(size * 1.28),
            fontWeight: bold ? "700" : "400",
            letterSpacing: size >= 21 ? -0.65 : 0,
            flexShrink: 1,
        }}>
      {str}
    </Text>);
    const cap = (s: string) => text(s.toUpperCase(), 11, accent, true);
    const row = (l: string, r: string, large = false) => (<View style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
        }}>
      {text(l, 14, muted)}
      {text(r, large ? 20 : 15, ink, true)}
    </View>);
    const bar = (x: number) => (<View style={{
            height: 6,
            borderRadius: 5,
            backgroundColor: edge,
            overflow: "hidden",
        }}>
      <View style={{
            height: 6,
            borderRadius: 5,
            backgroundColor: accent,
            width: (x + "%") as `${number}%`,
        }}/>
    </View>);
    const tag = (s: string) => (<View style={{
            borderRadius: 16,
            borderWidth: 1,
            borderColor: edge,
            paddingHorizontal: 12,
            paddingVertical: 6,
            alignSelf: "flex-start",
        }}>
      {text(s, 13, accent, true)}
    </View>);
    const ticket = (a: string, b: string) => (<View style={{ flex: 1, gap: 3 }}>
      {cap(a)}
      {text(b, 22, ink, true)}
    </View>);
    const seam = (<View style={{ borderTopWidth: 1, borderStyle: "dashed", borderColor: edge }}/>);
    const between = {
        flexDirection: "row" as const,
        alignItems: "center" as const,
        gap: 12,
    };
    function content() {
        return (<View style={{
                ...between,
                borderWidth: 1,
                borderColor: edge,
                borderRadius: 15,
                padding: 14,
            }}>
        <View style={{ gap: 5, flex: 1 }}>
          {cap("Sat 20 June   /   19:30")}
          {text("The Tempest", 19, ink, true)}
          {text(done ? "Stalls · Door 2" : "Stalls · One guest", 14, muted)}
        </View>
        <View style={{
                borderLeftWidth: 1,
                paddingLeft: 16,
                borderStyle: "dashed",
                borderColor: edge,
            }}>
          {text("ABCDE"[opt] + (v + 1), 26, accent, true)}
          {text("$" + [95, 80, 65, 55, 45][opt], 14, muted)}
        </View>
      </View>);
    }
    return <View style={{ gap: 10, paddingVertical: 8 }}>{content()}</View>;
}
const initial = [0, 8, 2, 0, 30, 1, 34, 45, 8, 3];
const clamp = (n: number, m: number) => Math.min(m, Math.max(0, Math.round(n)));
type Piece = {
    children?: React.ReactNode;
    style?: React.CSSProperties & {
        paddingVertical?: number;
        paddingHorizontal?: number;
    };
};
function View({ children, style = {} }: Piece) {
    const { paddingVertical, paddingHorizontal, ...rest } = style;
    return <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0, borderStyle: 'solid', borderWidth: 0, paddingBlock: paddingVertical, paddingInline: paddingHorizontal, ...rest }}>{children}</div>;
}
function Text({ children, style = {} }: Piece) { return <span style={{ ...style, lineHeight: style.lineHeight ? style.lineHeight + 'px' : undefined }}>{children}</span>; }
const Svg = "svg", Label = "text", Path = "path";
function G({ rotation = 0, origin = "0,0", x = 0, y = 0, ...props }: React.SVGProps<SVGGElement> & {
    rotation?: number;
    origin?: string;
}) {
    return <g transform={`translate(${x} ${y}) rotate(${rotation} ${origin})`} {...props}/>;
}
function Rect({ rotation = 0, origin = "0,0", ...props }: React.SVGProps<SVGRectElement> & {
    rotation?: number;
    origin?: string;
}) { return <rect transform={`rotate(${rotation} ${origin})`} {...props}/>; }
export function Feature({ id }: {
    id: number;
}) {
    const root = useRef<HTMLDivElement>(null), start = useRef({ x: 0, y: 0, v: 0, opt: 0 });
    const [night, theme] = useState(false), [reduced, reduce] = useState(true);
    useEffect(() => {
        const m = matchMedia('(prefers-reduced-motion: reduce)'), d = matchMedia('(prefers-color-scheme: dark)');
        const sync = () => { reduce(m.matches); theme(!!root.current?.closest('.dark') || d.matches); };
        sync();
        m.addEventListener('change', sync);
        d.addEventListener('change', sync);
        const observer = new MutationObserver(sync);
        for (let el: HTMLElement | null = root.current; el; el = el.parentElement)
            observer.observe(el, { attributes: true, attributeFilter: ['class'] });
        return () => { observer.disconnect(); m.removeEventListener('change', sync); d.removeEventListener('change', sync); };
    }, []);
    const [v, set] = useState(3), [opt, choose] = useState(2), [phase, go] = useState(0), [failed, fail] = useState(false), [playing, play] = useState(false), [dragging, drag] = useState(false);
    const [category, title, request, saved, accent, bg] = [
        "Theatre seats",
        "The Tempest",
        "Choose your seat",
        "Seat reserved",
        "#5e2433",
        "#321e2b",
    ];
    const dim = night || [1, 6, 8, 9].includes(id), paper = dim ? "#141b23" : "#fff", ink = dim ? "#fbfaf7" : "#151e23", muted = dim ? "#bac5d0" : "#586167", border = dim ? "#384454" : "#e0e4e7", fill = dim
        ?
            "#ffd098"
        : accent;
    const max = 9;
    const label = "Row " + "ABCDE"[opt] + "   ·   Seat " + (v + 1);
    const conflict = taken(opt, v)
        ? "That seat is taken. Pick a lighter seat."
        : "";
    const note = "$" + [95, 80, 65, 55, 45][opt] + "   ·   Sat 20 June, 19:30";
    useEffect(() => {
        if (!playing)
            return;
        const timer = setInterval(() => set((n) => (n >= 100 ? 0 : n + 1)), 3600);
        return () => clearInterval(timer);
    }, [playing]);
    function update(n: number) {
        set(clamp(n, max));
        fail(false);
    }
    function point(x: number, y: number) {
        ;
        ;
        ;
        ;
        {
            let seat = clamp((x - 39 - (x > 170 ? 14 : 0)) / 27, 9);
            choose(clamp((y - 72 + (seat - 4.5) ** 2 * 0.44) / 32, 4));
            update(seat);
        }
    }
    const options: Record<number, string[]> = {
        1: ["Tonight", "Weekdays"],
        2: ["Studio 02", "Video call"],
        3: ["Standard", "First +$22"],
        4: ["Personal", "Backup"],
        7: ["Amber", "Blue hour"],
    };
    function next() {
        play(false);
        if (phase === 0) {
            ;
            go(1);
        }
        else if (phase === 1) {
            go(2);
        }
        else {
            go(0);
            set(3);
            choose(2);
            fail(false);
        }
    }
    const unit = 1;
    const preset = null as string[] | null;
    const btn = (name: string, fn: () => void, selected?: boolean, disabled = false, desc?: string) => <button type="button" key={name} disabled={disabled} aria-pressed={selected} aria-label={desc} onClick={fn}>{name}</button>;
    function pointer(e: React.PointerEvent<HTMLDivElement>, stage: string) {
        if (phase)
            return;
        const target = e.currentTarget;
        const rect = target.getBoundingClientRect();
        const x = (e.clientX - rect.left) * 340 / rect.width, y = (e.clientY - rect.top) * 248 / rect.height;
        if (stage === 'down') {
            target.setPointerCapture(e.pointerId);
            start.current = { x, y, v, opt };
            drag(true);
            point(x, y);
            return;
        }
        if (!target.hasPointerCapture(e.pointerId))
            return;
        const dx = x - start.current.x, dy = y - start.current.y, base = start.current.v;
        point(x, y);
        ;
        ;
        ;
        ;
        ;
        if (stage === 'up') {
            target.releasePointerCapture(e.pointerId);
            drag(false);
        }
    }
    const tone = dim ? '#14202b' : 'white';
    return <div className="ttSignature" ref={root} style={{ "--fg": ink, "--mut": muted, "--accent": fill, "--contrast": tone, "--edge": border, "--paper": paper } as React.CSSProperties}>
    <style>{`
.ttSignature{container-type:inline-size;width:100%;max-width:1080px;margin:auto;text-align:left;background:var(--background,var(--paper));color:var(--foreground,var(--fg));font:inherit;line-height:1.3;border-radius:var(--radius,22px);overflow:hidden}
.ttSignature *{box-sizing:border-box}.ttSignature .fgFrame{display:grid;align-items:center;gap:18px;padding:clamp(14px,4cqw,30px)}
.ttSignature .fgStack{display:grid;gap:12px;min-width:0}.ttSignature .fgOver{color:var(--primary,var(--accent));letter-spacing:1.6px;text-transform:uppercase;font-weight:700;font-size:11px}
.ttSignature .fgTitle{font-size:clamp(25px,7cqw,37px);letter-spacing:-.04em;line-height:1.12;font-weight:650}
.ttSignature .fgArt{border-radius:18px;aspect-ratio:340/248;width:100%;overflow:hidden;touch-action:none;user-select:none;cursor:grab}
.ttSignature .fgArt svg{display:block;width:100%;height:100%;pointer-events:none}
.ttSignature .fgRow{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.ttSignature .fgRow strong{flex:1;min-width:86px;text-align:center;font-size:17px;letter-spacing:-.03em}
.ttSignature button{flex:1 0 auto;display:block;font:inherit;font-size:14px;font-weight:600;cursor:pointer;border:1px solid var(--border,var(--edge));padding:10px 12px;border-radius:var(--radius,15px);background:transparent;color:inherit;min-height:44px;min-width:44px}
.ttSignature button[aria-pressed=true],.ttSignature button.fgAction{background:var(--primary,var(--accent));color:var(--primary-foreground,var(--contrast));border-color:transparent}
.ttSignature button:disabled{opacity:.48;cursor:default}.ttSignature button:focus-visible{outline:3px solid var(--primary,var(--accent));outline-offset:2px}
.ttSignature .fgHint{font-size:14px;color:var(--muted-foreground,var(--mut))}.ttSignature .fgStatus{font-size:22px;font-weight:650;letter-spacing:-.03em}.ttSignature .fgRow button[aria-label]{flex:0 0 auto}
@container(min-width:640px){.ttSignature .fgFrame{grid-template-columns:1fr 1fr;gap:32px}}
@media(prefers-reduced-motion:no-preference){.ttSignature button{transition:transform .18s}.ttSignature button:active{transform:scale(.96)}.ttSignature .fgStack{animation:fgPop .32s ease-out}@keyframes fgPop{from{transform:translateY(9px);opacity:.2}}}
`}</style>
    <div className="fgFrame">
    <div className="fgStack"><div className="fgOver">{category}</div><div className="fgTitle" style={{ fontFamily: "Georgia,serif", fontWeight: 400 }}>{title}</div>
    <div className="fgArt" style={{ background: bg, cursor: phase ? 'default' : dragging ? 'grabbing' : 'grab' }} aria-hidden="true" onPointerDown={e => pointer(e, 'down')} onPointerMove={e => pointer(e, 'move')} onPointerUp={e => pointer(e, 'up')} onPointerCancel={() => {
            drag(false);
            if (!phase) {
                update(start.current.v);
                choose(start.current.opt);
            }
        }}>
    <Scene id={id} v={v} opt={opt} phase={phase} playing={playing} motion={!reduced}/></div></div>
    <div key={phase} className="fgStack" aria-live="polite">
        {phase ? <><div className="fgStatus">{phase === 1 ? ("Review your seat") : saved}</div><Decision {...{ id, v, opt, done: phase === 2, ink: "var(--foreground,var(--fg))", muted: "var(--muted-foreground,var(--mut))", accent: "var(--primary,var(--accent))", edge: "var(--border,var(--edge))" }}/>{phase === 2 && <div className="fgHint">Sample only. No external changes.</div>}</> : <>
        <div className="fgHint">{"Tap a seat. Dim seats are taken."}</div>
        <div className="fgRow">{!preset && btn("−", () => update(v - unit), undefined, v === 0, "Decrease " + category)}<strong>{label}</strong>{!preset && btn("+", () => update(v + unit), undefined, v === max, "Increase " + category)}</div>
        <div className="fgHint" style={{ textAlign: "center" }}>{note}</div>
        {preset && <div className="fgRow">{preset.map((s, i) => btn(s, () => update(i), v === (i)))}</div>}
        {options[id] && <div className="fgRow">{options[id].map((s, i) => { let k = i; return btn(s, () => { choose(k); fail(false); }, opt === k); })}</div>}
        {false}
        {false}
        {false}
        {false}
        {<div className="fgRow">{"ABCDE".split("").map((s, i) => btn(s, () => choose(i), opt === i, false, "Row " + s))}</div>}
        {(failed || conflict) && <div role="alert">{conflict || "Personal declined. Your $50 gift balance is intact. Choose Backup and try again."}</div>}</>}
    <div className="fgRow">{phase === 1 && btn("Edit", () => go(0))}<button type="button" className="fgAction" onClick={next} disabled={failed || !!conflict}>{phase === 2 ?
            "Choose again"
            : phase === 1 ?
                "Reserve seat"
                : "Review"}</button></div></div></div></div>;
}
export default function Screen() { return <Feature id={9}/>; }
