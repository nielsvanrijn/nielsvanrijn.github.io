<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { watchOnScreen } from '../ui-vue/motion'

const PHONES = [
  { id: 'topography', name: 'Topography' },
  { id: 'bloom', name: 'Bloom' },
  { id: 'ink', name: 'Ink', light: true },
  { id: 'electric', name: 'Thunderstorm' },
]

const row = ref<HTMLElement | null>(null)
const videos: HTMLVideoElement[] = []
const now = ref(new Date())
const time = () => now.value.toLocaleTimeString('en-GB', { hour: 'numeric', minute: '2-digit' })
const day = () => now.value.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

/** Wakes the phone: the clip runs once and rests on its last frame, as on the lock screen */
function wake(i: number) {
  const v = videos[i]
  if (!v || (!v.paused && v.currentTime < 0.6)) return
  v.currentTime = 0
  v.play().catch(() => {})
}
function hover(e: PointerEvent, i: number) {
  if (e.pointerType === 'mouse') wake(i)
}

let stop: (() => void) | undefined
let clock: ReturnType<typeof setInterval> | undefined
const timers: ReturnType<typeof setTimeout>[] = []
onMounted(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let woken = false
  stop = watchOnScreen(row.value!, (on) => {
    clearInterval(clock)
    if (!on) return
    now.value = new Date()
    clock = setInterval(() => (now.value = new Date()), 10_000)
    if (woken || still) return
    woken = true
    PHONES.forEach((_, i) => timers.push(setTimeout(wake, 500 + i * 450, i)))
  })
})
onBeforeUnmount(() => {
  stop?.()
  clearInterval(clock)
  timers.forEach(clearTimeout)
})
</script>

<template>
  <div ref="row" class="phones">
    <button
      v-for="(p, i) in PHONES"
      :key="p.id"
      type="button"
      class="phone"
      :class="{ light: p.light }"
      :aria-label="`Wake the ${p.name} lock screen`"
      @click="wake(i)"
      @pointerenter="hover($event, i)"
    >
      <span class="glass">
        <video :ref="(el) => { if (el) videos[i] = el as HTMLVideoElement }" :src="`media/phones/${p.id}.mp4`" :poster="`media/phones/${p.id}.jpg`" width="480" height="1044" muted playsinline preload="none" />
        <span class="island" />
        <span class="when">{{ day() }}</span>
        <span class="time">{{ time() }}</span>
        <span class="bar" />
      </span>
      <span class="called">{{ p.name }}</span>
    </button>
  </div>
</template>

<style>
.phones { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(12px, 2vw, 28px); }
.phone { container-type: inline-size; padding: 0; border: 0; background: none; color: inherit; font: inherit; cursor: pointer; text-align: center; }
.glass { position: relative; display: block; overflow: hidden; border-radius: 14.5cqi; background: #000; color: #fff; box-shadow: 0 0 0 1.6cqi #0c0d0e, 0 0 0 2.4cqi #6d7375, 0 6cqi 10cqi -3cqi rgb(0 0 0 / .8); transition: transform .3s cubic-bezier(.2, .8, .2, 1); }
.phone:active .glass { transform: scale(.985); }
.glass video { display: block; width: 100%; height: auto; }
.glass span { position: absolute; left: 0; right: 0; pointer-events: none; }
.glass .island { top: 2.8cqi; left: 34%; right: 34%; height: 8.6cqi; border-radius: 5cqi; background: #000; }
.glass .when { top: 14.5cqi; font-size: 5.4cqi; font-weight: 560; }
.glass .time { top: 22.5cqi; font-size: 24cqi; font-weight: 620; line-height: 1; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.glass .bar { bottom: 2.2cqi; left: 32%; right: 32%; height: 1.3cqi; border-radius: 1cqi; background: currentColor; }
.light .when, .light .time { color: #17191a; }
.light .bar { background: #17191a; }
.called { display: block; margin-top: 16px; font-size: .875rem; font-weight: 500; color: var(--ui-text-muted); }
@media (max-width: 760px) {
  .phones { grid-auto-flow: column; grid-template-columns: none; grid-auto-columns: 58%; gap: 22px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 6px 20px 14px; margin: 0 -20px; scrollbar-width: none; }
  .phone { scroll-snap-align: center; }
}
</style>
