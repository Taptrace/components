<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";

const props = withDefaults(defineProps<{ title: string; seconds?: number; action?: string }>(), { seconds: 1.1, action: "Hold to approve" });
const emit = defineEmits<{ approve: []; decline: [] }>();
const amount = ref(0);
const answer = ref<"yes" | "no" | null>(null);
const note = ref("");
const armed = ref(false);
let on = false, frame = 0, last = 0, used = 0;
onBeforeUnmount(() => cancelAnimationFrame(frame));

function finish(next: "yes" | "no") {
  cancelAnimationFrame(frame);
  on = false;
  amount.value = next === "yes" ? 1 : 0;
  answer.value = next;
  note.value = next === "yes" ? "Approved. The agent can continue." : "Declined. Nothing was changed.";
  if (next === "yes") emit("approve");
  else emit("decline");
}
function tick(now: number) {
  const dt = (now - (last || now)) / 1000;
  last = now;
  amount.value = Math.max(0, Math.min(1, amount.value + (on ? dt / props.seconds : -dt * 3.5)));
  if (amount.value >= 1) return finish("yes");
  if (on || amount.value > 0) frame = requestAnimationFrame(tick);
}
function start() {
  if (answer.value || on) return;
  on = true;
  last = 0;
  used = Date.now();
  note.value = "";
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(tick);
}
function release() {
  if (!on) return;
  on = false;
  used = Date.now();
  if (amount.value < 1) note.value = "Keep holding until the button is full.";
}
function down(event: PointerEvent) {
  if (event.button !== 0) return;
  (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  start();
}
function key(event: KeyboardEvent, pressed: boolean) {
  if (event.key !== " " && event.key !== "Enter") return;
  event.preventDefault();
  if (!pressed) release();
  else if (!event.repeat) start();
}
// Screen readers and voice control can't hold, so they confirm with a second press.
function press() {
  if (answer.value || Date.now() - used < 600) return;
  if (armed.value) finish("yes");
  else { armed.value = true; note.value = "Press again to approve."; }
}
</script>

<template>
  <div class="ttHold" role="group" :aria-label="title" :style="{ '--p': amount }">
    <strong>{{ title }}</strong>
    <p v-if="$slots.default"><slot /></p>
    <div class="ttHoldRow">
      <button v-if="!answer" type="button" class="ttHoldNo" @click="finish('no')">Decline</button>
      <button
        type="button"
        class="ttHoldYes"
        :aria-disabled="!!answer"
        @pointerdown="down"
        @pointerup="release"
        @pointercancel="release"
        @blur="release"
        @contextmenu.prevent
        @keydown="key($event, true)"
        @keyup="key($event, false)"
        @click="press"
      >
        <i aria-hidden="true" />
        <span>{{ answer === "no" ? "Declined" : answer ? "Approved" : action }}</span>
        <b aria-hidden="true">
          <svg v-if="answer === 'yes'" viewBox="0 0 17 17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 3.7 3.6L14 5" /></svg>
          {{ answer === "yes" ? "Approved" : action }}
        </b>
      </button>
    </div>
    <output aria-live="polite">{{ note }}</output>
  </div>
</template>

<style>
.ttHold{--p:0;box-sizing:border-box;width:100%;padding:20px;border-radius:24px;background:var(--card,var(--tile,#fff));color:var(--card-foreground,var(--ink,#15171c));box-shadow:0 0 0 1px color-mix(in srgb,currentColor 10%,transparent),0 20px 44px -30px #14205a66;font:400 15px/1.5 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.012em;text-align:left}
.ttHold strong{display:block;font-size:17px;line-height:1.35;font-weight:600;letter-spacing:-.022em}
.ttHold p{margin:5px 0 0;color:color-mix(in srgb,currentColor 68%,transparent)}
.ttHoldRow{display:flex;gap:8px;margin-top:18px}
.ttHold button{all:unset;white-space:nowrap;box-sizing:border-box;position:relative;display:flex;align-items:center;justify-content:center;min-height:50px;padding:0 18px;border-radius:15px;cursor:pointer;font-weight:560;text-align:center;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;transition:transform .2s,background .3s}
.ttHold button[hidden]{display:none}
.ttHold button:focus-visible{outline:2px solid var(--primary,#3048ed);outline-offset:3px}
.ttHold .ttHoldNo{background:color-mix(in srgb,currentColor 6%,transparent)}
.ttHold .ttHoldYes{flex:1;overflow:hidden;isolation:isolate;background:color-mix(in srgb,var(--primary,#3048ed) 13%,transparent);transform:scale(calc(1 - var(--p)*.022))}
.ttHoldYes i{position:absolute;inset:-1px;z-index:-1;border-radius:inherit;background:linear-gradient(90deg,var(--primary,#3048ed) 60%,#7ea0ff);clip-path:inset(0 calc(100% - var(--p)*100%) 0 0 round 15px)}
.ttHoldYes b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:inherit;color:var(--primary-foreground,#fff);clip-path:inset(0 calc(100% - var(--p)*100%) 0 0)}
.ttHoldYes svg{width:17px;height:17px;stroke-dasharray:18;animation:ttMark .4s ease-out backwards}
.ttHold output{display:block;min-height:20px;margin-top:10px;font-size:13.5px;color:color-mix(in srgb,currentColor 66%,transparent)}
@keyframes ttMark{from{stroke-dashoffset:18}}
@media (prefers-reduced-motion:reduce){.ttHold .ttHoldYes{transform:none}.ttHoldYes svg{animation:none}}
</style>
