"use client";
import { useEffect, useRef } from "react";

// ── engine ──
export type SubTask = { id: string; label: string; status: "waiting" | "running" | "done" };
export type SubAgentColors = { deep: string; main: string; light: string; tint: string };
export const subAgentColors: SubAgentColors = { deep: "#0a3cb4", main: "#2362f6", light: "#a6cdff", tint: "#bfeaff" };
export const MAX_TASKS = 6;

const vertex = "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}";
const fragment = `precision highp float;
varying vec2 v;
uniform vec2 res;uniform float t,busy,scale;uniform vec3 balls[7];
uniform vec3 deep,main_,light,tint;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
float field(vec2 p){
  float d=length(p-balls[0].xy)-balls[0].z*(1.+.012*sin(atan(p.y,p.x)*3.+t*2.));
  for(int i=1;i<7;i++){if(balls[i].z>.5)d=smin(d,length(p-balls[i].xy)-balls[i].z,46.*scale);}
  return d;
}
vec3 silk(vec3 n,float seed){
  n.xz*=rot(t*.35+busy*n.y*1.2);n.xy*=rot(.5+t*.11);
  float f=1.+busy*.35;vec3 q=n*(1.15+.35*f)+seed;
  for(float i=1.;i<5.;i++){q+=.62/i*sin(q.yzx*i*1.25*f+vec3(t*.7,t*.5+i,t*.6-i));}
  float a=.5+.5*sin(q.x*1.7+q.y),b=.5+.5*sin(q.y*1.5-q.z*1.8+1.);
  float ridge=pow(1.-abs(sin(q.x*1.35+q.z*.9)),2.6);
  vec3 c=mix(deep,main_,smoothstep(.05,.7,a));
  c=mix(c,light,smoothstep(.45,1.,b)*.85);
  c=mix(c,tint,smoothstep(.55,1.,a*b*1.35)*.7);
  return c+ridge*.2*mix(light,vec3(1.),.45);
}
void main(){
  vec2 p=v*res*.5;
  float d=field(p);
  float alpha=1.-smoothstep(-1.2,.6,d);
  if(alpha<=0.){gl_FragColor=vec4(0.);return;}
  // The nearest drop sets how round the surface looks here.
  float near=1e5,size=balls[0].z,seed=0.;vec2 mid=balls[0].xy;
  for(int i=0;i<7;i++){if(balls[i].z>.5){float e=length(p-balls[i].xy)-balls[i].z;float w=exp(-max(0.,e-near)*.02);if(e<near){near=e;size=mix(size,balls[i].z,w);mid=balls[i].xy;seed=float(i)*1.7*smoothstep(1.2,2.2,length(mid)/balls[0].z);}}}
  float e=.75;
  vec2 g=vec2(field(p+vec2(e,0.))-field(p-vec2(e,0.)),field(p+vec2(0.,e))-field(p-vec2(0.,e)))/(2.*e);
  float k=clamp(1.+d/size,0.,1.);
  float z=sqrt(max(0.,1.-k*k));
  vec3 n=vec3(g*k,z);
  vec3 c=silk(normalize(vec3(n.xy*(.72+.28*k*k),z+.15)),seed);
  float pool=smoothstep(.45,-1.05,n.y+.22*sin(n.x*2.3+t*.6)+.12*sin(n.x*4.1-t*.45));
  c=mix(c,mix(light,vec3(1.),.25),pool*.62);
  c=mix(c,mix(light,vec3(1.),.55),pow(1.-z,2.6)*.75);
  c*=.8+.32*z+.16*n.y;
  c+=pow(max(0.,dot(n,normalize(vec3(-.42,.62,.66)))),34.)*.75;
  c+=pow(max(0.,dot(n,normalize(vec3(.35,-.85,.3)))),4.)*.3*light;
  gl_FragColor=vec4(clamp(c,0.,1.)*alpha,alpha);
}`;
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function createSubAgents(root: HTMLElement, colors: Partial<SubAgentColors> = {}) {
  const canvas = root.querySelector("canvas")!;
  const labels = () => Array.from(root.querySelectorAll<HTMLElement>("[data-task]"));
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let tasks: SubTask[] = [], time = 4, last = 0, frame = 0, visible = true, busy = 0, bump = 0;
  const drops = Array.from({ length: MAX_TASKS }, () => ({ out: 0, speed: 0, was: "waiting" }));
  const spots: Record<string, WebGLUniformLocation | null> = {};
  if (gl) {
    const program = gl.createProgram()!;
    for (const [kind, code] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl.createShader(kind)!;
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const spot = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(spot);
    gl.vertexAttribPointer(spot, 2, gl.FLOAT, false, 0, 0);
    for (const name of ["res", "t", "busy", "scale", "balls", "deep", "main_", "light", "tint"]) spots[name] = gl.getUniformLocation(program, name);
    const paint = { ...subAgentColors, ...colors };
    ([["deep", paint.deep], ["main_", paint.main], ["light", paint.light], ["tint", paint.tint]] as const)
      .forEach(([name, hex]) => gl.uniform3fv(spots[name], rgb(hex)));
  }
  function draw() {
    const w = root.clientWidth, h = root.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    const W = Math.round(w * dpr), H = Math.round(h * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const core = Math.min(h * 0.29, w * 0.17), small = core * 0.27;
    const reach = Math.min(w * 0.5 - small - 12, core * 2.35);
    const balls = new Float32Array(21);
    const each = labels();
    tasks.slice(0, MAX_TASKS).forEach((task, i) => {
      const side = i % 2 ? -1 : 1, row = Math.floor(i / 2), rows = Math.ceil(tasks.filter((_, j) => j % 2 === i % 2).length);
      const lift = rows === 1 ? 0 : (row / (rows - 1) - 0.5) * 2;
      const out = drops[i].out, sway = calm.matches ? 0 : Math.sin(time * 0.9 + i * 2) * 3 * out;
      const x = side * (core * 0.45 + (reach - core * 0.45) * out), y = -lift * h * 0.31 * out + sway;
      balls.set([x * dpr, y * dpr, (small * (0.55 + 0.45 * Math.min(1, out))) * dpr], (i + 1) * 3);
      const label = each[i];
      if (label) {
        // Long labels stay inside the box on narrow screens.
        const half = label.offsetWidth / 2 + 2, middle = Math.max(half, Math.min(w - half, w / 2 + x));
        label.style.transform = `translate(${middle}px,${h / 2 - y + small + 8}px) translateX(-50%)`;
        label.style.opacity = String(Math.max(0, Math.min(1, (out - 0.72) * 4)));
      }
    });
    balls.set([0, 0, core * (1 + bump * 0.05) * dpr], 0);
    if (!gl) {
      canvas.style.background = `radial-gradient(circle at 50% 50%,${subAgentColors.main} ${core}px,transparent ${core + 1}px)`;
      return;
    }
    gl.viewport(0, 0, W, H);
    gl.uniform2f(spots.res, W, H);
    gl.uniform1f(spots.t, time);
    gl.uniform1f(spots.busy, busy);
    gl.uniform1f(spots.scale, (dpr * core) / 100);
    gl.uniform3fv(spots.balls, balls);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function step(dt: number) {
    drops.forEach((drop, i) => {
      const goal = tasks[i]?.status === "running" ? 1 : 0;
      drop.speed += ((goal - drop.out) * 46 - drop.speed * 9.5) * dt;
      const before = drop.out;
      drop.out = Math.max(0, drop.out + drop.speed * dt);
      if (before > 0.12 && drop.out <= 0.12 && !goal) bump = 1;
    });
    bump *= Math.exp(-dt * 4);
    busy += ((tasks.some((task) => task.status === "running") ? 1 : 0) - busy) * (1 - Math.exp(-dt * 3));
    time += dt * (0.55 + busy * 0.8);
  }
  function run(stamp: number) {
    step(Math.min(0.032, (stamp - (last || stamp)) / 1000));
    last = stamp;
    draw();
    frame = requestAnimationFrame(run);
  }
  function wake() {
    cancelAnimationFrame(frame);
    last = 0;
    if (calm.matches) { drops.forEach((drop, i) => { drop.out = tasks[i]?.status === "running" ? 1 : 0; }); draw(); return; }
    if (visible && !document.hidden) frame = requestAnimationFrame(run);
  }
  const eye = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  const size = new ResizeObserver(draw);
  eye.observe(root);
  size.observe(root);
  document.addEventListener("visibilitychange", wake);
  calm.addEventListener("change", wake);
  return {
    set(next: SubTask[]) { tasks = next; if (calm.matches) wake(); },
    destroy() {
      cancelAnimationFrame(frame);
      eye.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", wake);
      calm.removeEventListener("change", wake);
    },
  };
}
export const subAgentStyles = `
.ttSubAgents{position:relative;width:100%;height:100%;min-height:260px;overflow:hidden;font:500 13px/1.3 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.012em;color:var(--foreground,var(--ink,#15171c))}
.ttSubAgents canvas{position:absolute;inset:0;width:100%;height:100%}
.ttSubAgents ul{list-style:none;margin:0;padding:0}
.ttSubAgents li{position:absolute;left:0;top:0;margin:0;white-space:nowrap;opacity:0;pointer-events:none}
.ttSubAgents output{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
`;
// ── component ──
export default function SubAgents({ tasks, colors, className = "" }: {
  /** Up to six tasks. A running task leaves the orb; a finished one flows back. */
  tasks: SubTask[];
  colors?: Partial<SubAgentColors>;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof createSubAgents> | null>(null);
  const palette = JSON.stringify(colors ?? {});
  useEffect(() => {
    const made = createSubAgents(root.current!, JSON.parse(palette));
    engine.current = made;
    return () => made.destroy();
  }, [palette]);
  useEffect(() => engine.current?.set(tasks), [tasks, palette]);
  const running = tasks.filter((task) => task.status === "running").length;
  const done = tasks.filter((task) => task.status === "done").length;
  return (
    <div ref={root} className={"ttSubAgents " + className}>
      <style>{subAgentStyles}</style>
      <canvas aria-hidden="true" />
      <ul>{tasks.slice(0, MAX_TASKS).map((task) => <li key={task.id} data-task aria-hidden={task.status !== "running"}>{task.label}</li>)}</ul>
      <output aria-live="polite">{running ? `${running} running, ${done} done` : done === tasks.length && done ? "All tasks done" : "Ready"}</output>
    </div>
  );
}
