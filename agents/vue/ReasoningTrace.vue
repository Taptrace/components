<script setup lang="ts">
import { computed, ref, useId } from "vue";

const props = defineProps<{
  /** Add thoughts as they arrive. */
  thoughts: string[];
  /** Folds the thoughts into one line. People can open it again. */
  done?: boolean;
  seconds?: number;
}>();
const id = useId();
const open = ref(false);
const title = computed(() => (props.seconds === undefined ? "Finished thinking" : `Thought for ${props.seconds} second${props.seconds === 1 ? "" : "s"}`));
const words = (thought: string) => thought.split(/(?<=\s)/);
</script>

<template>
  <div class="ttReason" :data-done="done">
    <button v-if="done" type="button" :aria-expanded="open" :aria-controls="id" @click="open = !open">
      {{ title }}
      <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 3.5 4.5 4.5L6 12.5" /></svg>
    </button>
    <div v-else class="ttReasonNow" role="status">Thinking</div>
    <div :id="id" class="ttReasonView" :data-open="!done || open">
      <div>
        <ol>
          <li v-for="(thought, i) in thoughts" :key="i" :aria-label="thought"><span v-for="(word, j) in words(thought)" :key="j" aria-hidden="true" :style="{ animationDelay: j * 45 + 'ms' }">{{ word }}</span></li>
        </ol>
      </div>
    </div>
  </div>
</template>

<style>
.ttReason{font:400 15px/1.55 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.012em;color:var(--foreground,var(--ink,#15171c));text-align:left}
.ttReason button{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:9px;min-height:44px;cursor:pointer;font-weight:550;border-radius:8px}
.ttReason button:focus-visible{outline:2px solid var(--primary,#2362f6);outline-offset:3px}
.ttReason button svg{width:15px;height:15px;transition:transform .3s}
.ttReason button[aria-expanded=true] svg{transform:rotate(90deg)}
.ttReasonNow{display:flex;align-items:center;min-height:44px;font-weight:550;width:fit-content;color:transparent;background:linear-gradient(100deg,var(--foreground,var(--ink,#15171c)) 32%,var(--primary,#2362f6) 44%,#a9c0ff 50%,var(--primary,#2362f6) 56%,var(--foreground,var(--ink,#15171c)) 68%) 100% 0/280% 100%;-webkit-background-clip:text;background-clip:text;animation:ttSweep 2.3s linear infinite}
.ttReasonView{display:grid;grid-template-rows:1fr;transition:grid-template-rows .5s cubic-bezier(.2,.8,.2,1),opacity .35s}
.ttReasonView[data-open=false]{grid-template-rows:0fr;opacity:0;visibility:hidden;transition:grid-template-rows .5s cubic-bezier(.2,.8,.2,1),opacity .3s,visibility 0s .5s}
.ttReasonView>div{min-height:0;overflow:hidden}
.ttReason ol{list-style:none;margin:0;padding:0 0 4px 17px;border-left:1.5px solid color-mix(in srgb,currentColor 13%,transparent);display:grid;gap:9px}
.ttReason li{margin:0;color:color-mix(in srgb,currentColor 64%,transparent);transition:color .5s}
.ttReason[data-done=false] li:last-child{color:inherit}
.ttReason li span{display:inline-block;white-space:pre;animation:ttWord .55s cubic-bezier(.2,.7,.2,1) backwards}
@keyframes ttSweep{to{background-position:0 0}}
@keyframes ttWord{from{opacity:0;filter:blur(7px);transform:translateY(5px)}}
@media (prefers-reduced-motion:reduce){.ttReasonNow,.ttReason li span{animation:none}.ttReasonNow{background-position:0 0}.ttReasonView,.ttReason button svg{transition:none!important}}
</style>
