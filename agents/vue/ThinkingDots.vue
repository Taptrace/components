<script lang="ts">
export type DotShape = "think" | "search" | "read" | "write" | "code" | "check";
const SIDE = 21;

function trace(shape: DotShape, g: CanvasRenderingContext2D) {
  g.lineWidth = 2.3;
  g.lineCap = g.lineJoin = "round";
  g.beginPath();
  if (shape === "search") {
    g.arc(9, 9, 5.6, 0, 7);
    g.moveTo(13.4, 13.4);
    g.lineTo(18, 18);
  } else if (shape === "read") {
    for (const [y, end] of [[4.5, 17.5], [8.5, 17.5], [12.5, 17.5], [16.5, 11.5]]) { g.moveTo(3.5, y); g.lineTo(end, y); }
  } else if (shape === "write") {
    g.moveTo(4, 17); g.lineTo(5.4, 12.6); g.lineTo(14, 4); g.lineTo(17, 7); g.lineTo(8.4, 15.6); g.closePath();
  } else if (shape === "code") {
    g.moveTo(7, 5.5); g.lineTo(2.5, 10.5); g.lineTo(7, 15.5);
    g.moveTo(14, 5.5); g.lineTo(18.5, 10.5); g.lineTo(14, 15.5);
  } else if (shape === "check") {
    g.moveTo(3.8, 11); g.lineTo(8.6, 15.8); g.lineTo(17.4, 5.6);
  }
  g.stroke();
}
const masks: Partial<Record<DotShape, number[]>> = {};
function mask(shape: DotShape) {
  if (shape === "think") return null;
  if (masks[shape]) return masks[shape]!;
  const c = document.createElement("canvas");
  c.width = c.height = SIDE;
  const g = c.getContext("2d")!;
  trace(shape, g);
  const data = g.getImageData(0, 0, SIDE, SIDE).data;
  return (masks[shape] = Array.from({ length: SIDE * SIDE }, (_, i) => data[i * 4 + 3] / 255));
}

export function createDots(canvas: HTMLCanvasElement, accent = "#3048ed") {
  const ctx = canvas.getContext("2d")!;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const value = new Float32Array(SIDE * SIDE);
  let shape: DotShape = "think", since = 10, time = 0, last = 0, frame = 0, visible = true;
  function draw(dt: number) {
    const w = canvas.clientWidth, dpr = Math.min(2, devicePixelRatio || 1), size = Math.round(w * dpr);
    if (!size) return;
    if (canvas.width !== size) canvas.width = canvas.height = size;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, w);
    ctx.fillStyle = accent;
    const cell = w / SIDE, middle = (SIDE - 1) / 2, form = mask(shape);
    for (let i = 0; i < value.length; i++) {
      const x = i % SIDE, y = Math.floor(i / SIDE), far = Math.hypot(x - middle, y - middle);
      if (far > middle + 0.4) continue;
      // Two soft arms turn around the middle while there is nothing specific to show.
      const arm = 0.5 + 0.5 * Math.cos(2 * Math.atan2(y - middle, x - middle) + far * 0.62 - time * 3.2);
      let goal = Math.max(arm ** 2.2 * (1.12 - far / (middle + 4)), 0.95 - far * (0.36 + 0.07 * Math.sin(time * 2.4)));
      // A new shape arrives as a ring that spreads from the middle.
      if (form) goal = since * 26 > far ? form[i] * (0.86 + 0.14 * Math.sin(time * 4 - far * 0.7)) : goal;
      value[i] += (goal - value[i]) * (dt ? 1 - Math.exp(-dt * 11) : 1);
      const v = value[i];
      ctx.globalAlpha = 0.13 + 0.87 * v;
      ctx.beginPath();
      ctx.arc((x + 0.5) * cell, (y + 0.5) * cell, cell * (0.1 + 0.33 * v), 0, 7);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function run(stamp: number) {
    const dt = Math.min(0.05, (stamp - (last || stamp)) / 1000);
    last = stamp;
    time += dt;
    since += dt;
    draw(dt || 0.001);
    frame = requestAnimationFrame(run);
  }
  function wake() {
    cancelAnimationFrame(frame);
    last = 0;
    if (calm.matches) { since = 10; draw(0); return; }
    if (visible && !document.hidden) frame = requestAnimationFrame(run);
  }
  const eye = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  eye.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  calm.addEventListener("change", wake);
  return {
    set(next: DotShape) { if (next === shape) return; shape = next; since = 0; if (calm.matches) wake(); },
    destroy() {
      cancelAnimationFrame(frame);
      eye.disconnect();
      document.removeEventListener("visibilitychange", wake);
      calm.removeEventListener("change", wake);
    },
  };
}
</script>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";

const props = withDefaults(defineProps<{ shape?: DotShape; size?: number; accent?: string; label?: string }>(), { shape: "think", size: 120, accent: "#3048ed" });
const words: Record<DotShape, string> = {
  think: "Thinking", search: "Searching", read: "Reading", write: "Writing", code: "Writing code", check: "Done",
};
const canvas = ref<HTMLCanvasElement>();
let dots: ReturnType<typeof createDots> | undefined;
onMounted(() => { dots = createDots(canvas.value!, props.accent); dots.set(props.shape); });
watch(() => props.shape, (shape) => dots?.set(shape));
onBeforeUnmount(() => dots?.destroy());
</script>

<template>
  <canvas ref="canvas" role="img" :aria-label="label ?? words[shape]" :style="{ display: 'block', width: size + 'px', height: size + 'px' }" />
</template>
