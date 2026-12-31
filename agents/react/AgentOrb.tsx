"use client";
import { useEffect, useRef, type CSSProperties } from "react";

// ── engine ──
export type OrbState = "idle" | "listening" | "thinking" | "working" | "asking" | "done";
export type OrbColors = { deep: string; main: string; light: string; tint: string; ask: string };
export const orbColors: OrbColors = { deep: "#0a3cb4", main: "#2362f6", light: "#a6cdff", tint: "#bfeaff", ask: "#ff9d5c" };

// speed, fold, swirl, wobble, ask, glow
const moods: Record<OrbState, number[]> = {
  idle: [0.22, 0.95, 0.0, 0.008, 0, 0.15],
  listening: [0.45, 1.1, 0.0, 0.016, 0, 0.35],
  thinking: [0.95, 1.6, 1.0, 0.012, 0, 0.4],
  working: [1.4, 1.25, 2.2, 0.005, 0, 0.55],
  asking: [0.3, 0.9, 0.0, 0.006, 1, 0.3],
  done: [0.12, 0.7, 0.0, 0.004, 0, 0.9],
};

const vertex = "attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}";
const fragment = `precision highp float;
varying vec2 v;
uniform float t,level,fold,swirl,wobble,ask,glow,px;
uniform vec3 deep,main_,light,tint,warm;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 silk(vec3 n){
  n.xz*=rot(t*.35+swirl*n.y*1.5);
  n.xy*=rot(.5+t*.11);
  vec3 q=n*(1.15+.35*fold);
  for(float i=1.;i<5.;i++){q+=.62/i*sin(q.yzx*i*1.25*fold+vec3(t*.7,t*.5+i,t*.6-i));}
  float a=.5+.5*sin(q.x*1.7+q.y);
  float b=.5+.5*sin(q.y*1.5-q.z*1.8+1.);
  float ridge=pow(1.-abs(sin(q.x*1.35+q.z*.9)),2.6);
  vec3 c=mix(deep,main_,smoothstep(.05,.7,a));
  c=mix(c,light,smoothstep(.45,1.,b)*.85);
  c=mix(c,tint,smoothstep(.55,1.,a*b*1.35)*.7);
  c+=ridge*(.13+glow*.2)*mix(light,vec3(1.),.45);
  return c;
}
void main(){
  vec2 p=v*1.2;
  float ang=atan(p.y,p.x),r=length(p);
  float edge=1.+(wobble+level*.026)*(sin(ang*3.+t*2.1)+.6*sin(ang*4.-t*2.9)+.5*sin(ang*2.+t*1.3));
  float k=r/edge;
  float alpha=1.-smoothstep(1.-px*1.6,1.,k);
  if(alpha<=0.){gl_FragColor=vec4(0.);return;}
  float z=sqrt(max(0.,1.-k*k));
  vec3 n=vec3(p/edge,z);
  // Light bends near the rim, so the folds look like they sit inside glass.
  vec3 c=silk(normalize(vec3(n.xy*(.72+.28*k*k),z+.15)));
  // Light pools at the base. It turns warm when the agent needs an answer.
  float pool=smoothstep(.45,-1.05,n.y+.22*sin(n.x*2.3+t*.6)+.12*sin(n.x*4.1-t*.45));
  c=mix(c,mix(light,vec3(1.),.25),pool*.62*(1.-ask));
  c=mix(c,mix(warm,vec3(1.,.95,.86),pool*pool*.75),smoothstep(0.,.75,pool)*ask);
  float rim=pow(1.-z,2.6);
  c=mix(c,mix(light,vec3(1.),.55),rim*.75);
  c*=.8+.32*z+.16*n.y;
  float spot=pow(max(0.,dot(n,normalize(vec3(-.42,.62,.66)))),34.);
  float soft=pow(max(0.,dot(n,normalize(vec3(-.35,.6,.72)))),5.);
  float under=pow(max(0.,dot(n,normalize(vec3(.35,-.85,.3)))),4.);
  c+=spot*.6+soft*.2+under*.3*mix(light,warm,ask);
  c+=level*.22*(1.-k)*vec3(1.);
  gl_FragColor=vec4(clamp(c,0.,1.)*alpha,alpha);
}`;
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);

export function createOrb(canvas: HTMLCanvasElement, colors: Partial<OrbColors> = {}) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  let state: OrbState = "idle", level = 0, heard = 0, time = 4, last = 0, frame = 0, visible = true, flash = 0;
  const now = [...moods.idle];
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  if (!gl) {
    // Without WebGL the canvas still shows a coloured sphere.
    canvas.style.cssText += `;border-radius:50%;background:radial-gradient(circle at 35% 28%,#fff,${colors.light ?? orbColors.light} 22%,${colors.main ?? orbColors.main} 68%)`;
    return { set() {}, destroy() {} };
  }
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
  const at = (name: string) => gl.getUniformLocation(program, name);
  const spots = ["t", "level", "fold", "swirl", "wobble", "ask", "glow", "px"].map(at);
  const paint = { ...orbColors, ...colors };
  ([["deep", paint.deep], ["main_", paint.main], ["light", paint.light], ["tint", paint.tint], ["warm", paint.ask]] as const)
    .forEach(([name, hex]) => gl.uniform3fv(at(name), rgb(hex)));

  function draw() {
    const size = Math.max(1, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio || 1)));
    if (canvas.width !== size) canvas.width = canvas.height = size;
    gl!.viewport(0, 0, size, size);
    const [, fold, swirl, wobble, ask, glow] = now;
    [time, heard, fold, swirl, wobble, ask, glow + flash, 2.4 / size].forEach((value, i) => gl!.uniform1f(spots[i], value));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  function run(stamp: number) {
    const dt = Math.min(0.05, (stamp - (last || stamp)) / 1000);
    last = stamp;
    const ease = 1 - Math.exp(-dt * 4.2);
    moods[state].forEach((goal, i) => { now[i] += (goal - now[i]) * ease; });
    heard += (level - heard) * (1 - Math.exp(-dt * 14));
    flash *= Math.exp(-dt * 2.6);
    time += dt * (0.4 + now[0] * 1.5 + heard * 0.8);
    draw();
    frame = requestAnimationFrame(run);
  }
  function wake() {
    cancelAnimationFrame(frame);
    last = 0;
    if (calm.matches) { moods[state].forEach((goal, i) => { now[i] = goal; }); draw(); return; }
    if (visible && !document.hidden) frame = requestAnimationFrame(run);
  }
  const eye = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  eye.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  calm.addEventListener("change", wake);
  wake();
  return {
    set(next: { state?: OrbState; level?: number }) {
      if (next.level !== undefined) level = Math.max(0, Math.min(1, next.level));
      if (next.state && next.state !== state) {
        state = next.state;
        if (state === "done") flash = 1.1;
        if (calm.matches) wake();
      }
    },
    destroy() {
      cancelAnimationFrame(frame);
      eye.disconnect();
      document.removeEventListener("visibilitychange", wake);
      calm.removeEventListener("change", wake);
    },
  };
}
// ── component ──
const words: Record<OrbState, string> = {
  idle: "Agent is ready", listening: "Agent is listening", thinking: "Agent is thinking",
  working: "Agent is working", asking: "Agent needs your answer", done: "Agent is done",
};

export default function AgentOrb({ state = "idle", level = 0, size = 200, colors, className, style }: {
  state?: OrbState;
  /** Voice volume from 0 to 1. Only needed while listening or speaking. */
  level?: number;
  size?: number | string;
  colors?: Partial<OrbColors>;
  className?: string;
  style?: CSSProperties;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const orb = useRef<ReturnType<typeof createOrb> | null>(null);
  const palette = JSON.stringify(colors ?? {});
  useEffect(() => {
    const made = createOrb(canvas.current!, JSON.parse(palette));
    orb.current = made;
    return () => made.destroy();
  }, [palette]);
  useEffect(() => orb.current?.set({ state, level }), [state, level, palette]);
  return (
    <canvas ref={canvas} role="img" aria-label={words[state]} className={className}
      style={{ display: "block", width: size, aspectRatio: "1", ...style }} />
  );
}
