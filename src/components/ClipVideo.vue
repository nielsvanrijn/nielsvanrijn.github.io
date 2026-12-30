<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { watchOnScreen } from '../ui-vue/motion'

defineProps<{ src: string, poster: string, label: string }>()

const video = ref<HTMLVideoElement | null>(null)
const wanted = ref(false)
const shown = ref(false)
let stop: (() => void) | undefined

onMounted(() => {
  wanted.value = !matchMedia('(prefers-reduced-motion: reduce)').matches
  stop = watchOnScreen(video.value!, on => (shown.value = on))
})
onBeforeUnmount(() => stop?.())
watch(() => wanted.value && shown.value, (on) => {
  // A phone in low power mode refuses; the button then starts it
  if (on) video.value?.play().catch(() => (wanted.value = false))
  else video.value?.pause()
})
</script>

<template>
  <div class="clip">
    <video ref="video" :src="src" :poster="poster" :aria-label="label" width="1280" height="800" muted loop playsinline preload="none" />
    <button type="button" class="hold" :aria-label="wanted ? 'Pause the recording' : 'Play the recording'" @click="wanted = !wanted">
      <svg viewBox="0 0 16 16" aria-hidden="true"><path v-if="wanted" d="M5 3.5v9M11 3.5v9" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" /><path v-else d="M5 3l8 5-8 5z" fill="currentColor" stroke="currentColor" stroke-linejoin="round" /></svg>
    </button>
  </div>
</template>

<style>
.clip { position: relative; }
.clip video { display: block; width: 100%; height: auto; border-radius: inherit; }
.hold { position: absolute; right: 8px; bottom: 8px; display: grid; place-items: center; width: 44px; height: 44px; border: 0; border-radius: 9px; background: rgb(12 13 14 / .72); color: #fff; cursor: pointer; }
.hold svg { width: 16px; }
</style>
