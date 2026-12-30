<script setup lang="ts">
import { type Component, defineAsyncComponent, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef } from 'vue'
import { vRest } from '../rest'

const props = defineProps<{ load: () => Promise<{ default: Component }> }>()

const stage = useTemplateRef<HTMLElement>('stage')
const scene = shallowRef<{ play?: () => void } | null>(null)
const near = ref(false)
const shown = ref(false)
const Scene = defineAsyncComponent(props.load)
const observers: IntersectionObserver[] = []

onMounted(() => {
  const follow = (to: typeof near, options: IntersectionObserverInit) => {
    const io = new IntersectionObserver(all => (to.value = all.at(-1)!.isIntersecting), options)
    io.observe(stage.value!)
    observers.push(io)
  }
  // Mounted a little early and let go again: a browser only gives so many WebGL contexts
  follow(near, { rootMargin: '240px 0px' })
  follow(shown, { threshold: 0.35 })
})
onBeforeUnmount(() => observers.forEach(o => o.disconnect()))

defineExpose({
  playing: () => shown.value && !!scene.value?.play,
  play: () => scene.value?.play?.(),
})
</script>

<template>
  <div ref="stage" v-rest class="relative isolate overflow-hidden bg-stage">
    <Transition enter-active-class="transition-opacity duration-500" enter-from-class="opacity-0">
      <component :is="Scene" v-if="near" ref="scene" />
    </Transition>
  </div>
</template>
