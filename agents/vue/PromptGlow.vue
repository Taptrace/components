<script setup lang="ts">
import { computed, useId } from "vue";

const text = defineModel<string>({ required: true });
const props = withDefaults(defineProps<{
  /** The light travels around the box while this is true. */
  working?: boolean;
  placeholder?: string;
  hint?: string;
  label?: string;
}>(), { placeholder: "Ask the agent to do something", label: "Message the agent" });
const emit = defineEmits<{ send: [value: string]; stop: [] }>();
const id = useId();
const ready = computed(() => !!text.value.trim());
function submit() {
  if (props.working) emit("stop");
  else if (ready.value) emit("send", text.value.trim());
}
function key(event: KeyboardEvent) {
  if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
  event.preventDefault();
  if (!props.working) submit();
}
</script>

<template>
  <form class="ttPrompt" :data-working="working" @submit.prevent="submit">
    <div class="ttPromptBox">
      <textarea v-model="text" rows="1" :aria-label="label" :aria-describedby="hint ? id : undefined" :placeholder="placeholder" @keydown="key" />
      <div class="ttPromptRow">
        <span :id="id" class="ttPromptHint">{{ hint }}</span>
        <button type="submit" :aria-label="working ? 'Stop' : 'Send'" :disabled="!working && !ready">
          <svg v-if="working" viewBox="0 0 18 18" aria-hidden="true"><rect x="4" y="4" width="10" height="10" rx="2.6" fill="currentColor" /></svg>
          <svg v-else viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 15V3.4M3.8 8.4 9 3.2l5.2 5.2" /></svg>
        </button>
      </div>
    </div>
  </form>
</template>

<style>
@property --tt-turn{syntax:"<angle>";inherits:false;initial-value:0deg}
.ttPrompt{--glow:var(--primary,#2362f6);--sky:#8fc4ff;--soft:#b5e6ff;position:relative;isolation:isolate;border-radius:24px;font:400 16px/1.5 "Inter Variable",Inter,system-ui,sans-serif;letter-spacing:-.012em;color:var(--card-foreground,var(--ink,#15171c));text-align:left}
.ttPrompt:before,.ttPrompt:after{content:"";position:absolute;pointer-events:none;border-radius:inherit;background:conic-gradient(from var(--tt-turn),transparent 0 8%,var(--soft) 20%,var(--sky) 29%,var(--glow) 40%,transparent 54% 60%,var(--sky) 76%,var(--glow) 84%,transparent 95%);opacity:0;transition:opacity .5s}
.ttPrompt:before{inset:-1.5px;z-index:-1}
.ttPrompt:after{--glow:#1c86ff;inset:-5px;z-index:-2;filter:blur(17px)}
.ttPrompt[data-working=true]:before{opacity:1;animation:ttTurn 2.8s linear infinite}
.ttPrompt[data-working=true]:after{opacity:.62;animation:ttTurn 2.8s linear infinite}
.ttPrompt:not([data-working=true]):focus-within:after{opacity:.2}
.ttPromptBox{display:grid;gap:8px;padding:17px 12px 12px 20px;border-radius:inherit;background:var(--card,var(--tile,#fff));box-shadow:0 0 0 1px color-mix(in srgb,currentColor 11%,transparent),0 14px 34px -22px #0b2c5a55;transition:box-shadow .3s}
.ttPrompt[data-working=true] .ttPromptBox{box-shadow:none}
.ttPrompt textarea{all:unset;display:block;box-sizing:border-box;width:100%;min-height:26px;max-height:150px;overflow-y:auto;white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;letter-spacing:inherit;color:inherit;resize:none;field-sizing:content}
.ttPrompt textarea::placeholder{color:color-mix(in srgb,currentColor 58%,transparent)}
.ttPromptRow{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:44px}
.ttPromptHint{font-size:13.5px;line-height:1.35;color:color-mix(in srgb,currentColor 66%,transparent)}
.ttPrompt button{all:unset;box-sizing:border-box;flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:15px;cursor:pointer;background:var(--glow);color:var(--primary-foreground,#fff);transition:background .25s,opacity .25s,transform .18s}
.ttPrompt button:active{transform:scale(.94)}
.ttPrompt button:disabled{cursor:default;background:color-mix(in srgb,currentColor 9%,transparent);color:inherit;opacity:.5}
.ttPrompt button:focus-visible{outline:2px solid var(--glow);outline-offset:3px}
.ttPrompt button svg{width:18px;height:18px}
@keyframes ttTurn{to{--tt-turn:360deg}}
@media (prefers-reduced-motion:reduce){.ttPrompt:before,.ttPrompt:after{animation:none!important}.ttPrompt button{transition:none}}
</style>
