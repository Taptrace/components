<script lang="ts">
export type RibbonColors = { from: string; middle: string; to: string };
export const ribbonColors: RibbonColors = { from: "#2362f6", middle: "#6aa8ff", to: "#8fdcff" };
const THREADS = 34;

/** `read` returns the current volume from 0 to 1. It is called once per frame. */
export function createRibbon(canvas: HTMLCanvasElement, read: () => number, colors: Partial<RibbonColors> = {}) {
  const ctx = canvas.getContext("2d")!;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const paint = { ...ribbonColors, ...colors };
  let time = 2, last = 0, frame = 0, visible = true, loud = 0, slow = 0;
  function draw() {
    const w = canvas.clientWidth, h = canvas.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const ink = ctx.createLinearGradient(0, 0, w, 0);
    ink.addColorStop(0, paint.from + "00");
    ink.addColorStop(0.16, paint.from);
    ink.addColorStop(0.52, paint.middle);
    ink.addColorStop(0.84, paint.to);
    ink.addColorStop(1, paint.to + "00");
    ctx.strokeStyle = ink;
    const points = Math.max(40, Math.round(w / 9)), amp = h * 0.43;
    for (let j = 0; j < THREADS; j++) {
      const f = j / (THREADS - 1), side = f * 2 - 1;
      ctx.globalAlpha = 0.16 + 0.7 * (1 - Math.abs(side)) ** 1.6;
      ctx.lineWidth = 0.8 + 0.7 * (1 - Math.abs(side));
      ctx.beginPath();
      for (let i = 0; i <= points; i++) {
        const u = i / points, hold = Math.sin(Math.PI * u) ** 1.5;
        // Two slow waves carry the shape. A third, faster one follows the voice.
        const wave =
          Math.sin(u * 5.2 + time * 0.9 + f * 1.9) * (0.1 + slow * 0.5) +
          Math.sin(u * 9.1 - time * 1.35 + f * 2.7) * (0.035 + loud * 0.42) +
          Math.sin(u * 19 + time * 3.6 + f * 1.2) * loud * 0.11;
        const y = h / 2 + amp * hold * (wave + side * (0.05 + slow * 0.2) * Math.sin(u * 7.4 + time * 0.7));
        if (i) ctx.lineTo(u * w, y); else ctx.moveTo(0, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  function run(stamp: number) {
    const dt = Math.min(0.05, (stamp - (last || stamp)) / 1000);
    last = stamp;
    const level = Math.max(0, Math.min(1, read()));
    loud += (level - loud) * (1 - Math.exp(-dt * (level > loud ? 20 : 7)));
    slow += (level - slow) * (1 - Math.exp(-dt * 3.2));
    time += dt * (0.7 + slow * 1.7);
    draw();
    frame = requestAnimationFrame(run);
  }
  function wake() {
    cancelAnimationFrame(frame);
    last = 0;
    if (calm.matches) { loud = 0.2; slow = 0.45; draw(); return; }
    if (visible && !document.hidden) frame = requestAnimationFrame(run);
  }
  const eye = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); });
  const size = new ResizeObserver(draw);
  eye.observe(canvas);
  size.observe(canvas);
  document.addEventListener("visibilitychange", wake);
  calm.addEventListener("change", wake);
  return {
    destroy() {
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
import { computed, onBeforeUnmount, onMounted, ref } from "vue";

const props = withDefaults(defineProps<{
  /** Volume from 0 to 1. */
  level?: number;
  /** For live audio: a function that returns the volume. It is called once per frame. */
  read?: () => number;
  colors?: Partial<RibbonColors>;
  height?: number | string;
  label?: string;
}>(), { level: 0, height: 160, label: "Voice activity" });
const canvas = ref<HTMLCanvasElement>();
const tall = computed(() => (typeof props.height === "number" ? props.height + "px" : props.height));
let ribbon: ReturnType<typeof createRibbon> | undefined;
onMounted(() => { ribbon = createRibbon(canvas.value!, () => (props.read ? props.read() : props.level), props.colors); });
onBeforeUnmount(() => ribbon?.destroy());
</script>

<template>
  <canvas ref="canvas" role="img" :aria-label="label" :style="{ display: 'block', width: '100%', height: tall }" />
</template>
