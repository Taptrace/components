<script lang="ts">
const vertex = "attribute vec2 a;varying vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0.,1.);}";
const fragment = `precision highp float;
varying vec2 v;uniform sampler2D img;uniform float t,p,ready;uniform vec2 res,fit;
float hash(vec2 x){return fract(sin(dot(x,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float cloud(vec2 x){return noise(x)*.6+noise(x*2.1+3.)*.28+noise(x*4.3+7.)*.12;}
void main(){
  vec2 a=vec2(res.x/res.y,1.),q=v*a;
  vec2 w=q*1.5+vec2(cloud(q*1.3+t*.16),cloud(q*1.3-t*.13+5.))*1.5;
  float m=cloud(w+t*.07),n=cloud(w*1.3-t*.09+9.);
  vec3 haze=mix(vec3(.14,.38,.96),vec3(.62,.77,1.),smoothstep(.25,.7,m));
  haze=mix(haze,vec3(.74,.92,1.),smoothstep(.45,.8,n));
  haze=mix(haze,vec3(1.),smoothstep(.5,.85,m*n*2.1)*.8);
  // The picture first shows as soft blocks of colour, then sharpens along the clouds.
  float open=smoothstep(0.,1.,clamp((p*1.55-m*.55)/1.,0.,1.));
  vec2 uv=(v-.5)*fit+.5;
  uv+=(vec2(m,n)-.5)*.2*(1.-open)*(1.-open);
  float cells=mix(16.,420.,open*open);
  vec2 grid=vec2(cells*a.x,cells);
  vec3 rough=texture2D(img,(floor(uv*grid)+.5)/grid).rgb,sharp=texture2D(img,uv).rgb;
  vec3 pic=mix(rough,sharp,smoothstep(.6,.95,open));
  float front=exp(-pow((open-.42)*4.2,2.))*step(.001,p)*(1.-smoothstep(.9,1.,p));
  vec3 c=mix(haze,pic,smoothstep(.12,.66,open)*ready);
  c+=front*.2+(hash(v*res+t)-.5)*.05*(1.-open);
  gl_FragColor=vec4(c,1.);
}`;

export function createReveal(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let time = 3, last = 0, frame = 0, visible = true, goal = 0, shown = 0, ratio = 1, ready = 0, gone = false;
  if (!gl) return { set() {}, load() {}, destroy() {} };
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
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([190, 215, 255]));
  for (const [key, value] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]])
    gl.texParameteri(gl.TEXTURE_2D, key, value);
  const at = Object.fromEntries(["t", "p", "ready", "res", "fit"].map((name) => [name, gl.getUniformLocation(program, name)]));
  function draw() {
    const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return;
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    gl!.viewport(0, 0, w, h);
    const box = w / h;
    gl!.uniform1f(at.t, time);
    gl!.uniform1f(at.p, shown);
    gl!.uniform1f(at.ready, ready);
    gl!.uniform2f(at.res, w, h);
    gl!.uniform2f(at.fit, Math.min(1, box / ratio), Math.min(1, ratio / box));
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
  }
  function run(stamp: number) {
    const dt = Math.min(0.05, (stamp - (last || stamp)) / 1000);
    last = stamp;
    time += dt * (1.6 - shown);
    shown += (goal - shown) * (1 - Math.exp(-dt * 3.4));
    if (goal === 1 && shown > 0.997) shown = 1;
    draw();
    // Once the picture is finished there is nothing left to animate.
    if (shown === 1 && ready) return;
    frame = requestAnimationFrame(run);
  }
  function wake() {
    cancelAnimationFrame(frame);
    last = 0;
    if (calm.matches) { shown = goal; draw(); return; }
    if (visible && !document.hidden) frame = requestAnimationFrame(run);
  }
  const eye = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  const size = new ResizeObserver(draw);
  eye.observe(canvas);
  size.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  calm.addEventListener("change", wake);
  let ticket = 0;
  return {
    set(progress: number) { goal = Math.max(0, Math.min(1, progress)); if (goal < shown - 0.5) shown = goal; wake(); },
    load(src: string) {
      const mine = ++ticket, image = new Image();
      image.crossOrigin = "anonymous";
      image.onload = () => {
        if (gone || mine !== ticket) return;
        ratio = image.naturalWidth / image.naturalHeight;
        gl!.pixelStorei(gl!.UNPACK_FLIP_Y_WEBGL, true);
        gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGB, gl!.RGB, gl!.UNSIGNED_BYTE, image);
        ready = 1;
        wake();
      };
      image.src = src;
    },
    destroy() {
      gone = true;
      cancelAnimationFrame(frame);
      eye.disconnect();
      size.disconnect();
      document.removeEventListener("visibilitychange", wake);
      calm.removeEventListener("change", wake);
    },
  };
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(defineProps<{
  /** Pass the picture when you have it. Until then the clouds keep moving. */
  src?: string;
  alt: string;
  /** From 0 to 1. */
  progress: number;
  ratio?: string;
  radius?: number;
}>(), { ratio: "4 / 3", radius: 20 });
const canvas = ref<HTMLCanvasElement>();
let reveal: ReturnType<typeof createReveal> | undefined;
onMounted(() => {
  reveal = createReveal(canvas.value!);
  if (props.src) reveal.load(props.src);
  reveal.set(props.progress);
});
watch(() => props.src, (src) => { if (src) reveal?.load(src); });
watch(() => props.progress, (progress) => reveal?.set(progress));
onBeforeUnmount(() => reveal?.destroy());
</script>

<template>
  <canvas
    ref="canvas"
    role="img"
    :aria-label="progress < 1 ? `Creating image: ${alt}` : alt"
    :style="{ display: 'block', width: '100%', aspectRatio: ratio, borderRadius: radius + 'px' }"
  />
</template>
