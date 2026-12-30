<script setup lang="ts">
import { type Component, useTemplateRef } from 'vue'
import { useTurns } from '../rounds'
import LiveStage from './LiveStage.vue'

defineProps<{ name: string, slug: string, load: () => Promise<{ default: Component }> }>()

const stage = useTemplateRef<InstanceType<typeof LiveStage>>('stage')
const played = useTurns({ ready: () => !!stage.value?.playing(), play: () => stage.value?.play() })

function again() {
  stage.value?.play()
  played()
}
</script>

<template>
  <article class="card flex flex-col">
    <LiveStage ref="stage" :load="load" class="h-72 cursor-pointer select-none sm:h-80" @click="again" />
    <div class="relative flex items-center justify-between gap-2 px-4 pt-1 pb-3">
      <h3 class="text-sm font-medium text-highlighted">
        <a :href="`ui-vue/labs/${slug}`" class="inline-flex items-center gap-1.5 rounded outline-offset-4 hover:underline hover:underline-offset-4">
          {{ name }}<UIcon name="i-lucide-arrow-up-right" class="size-3.5 text-dimmed" />
        </a>
      </h3>
      <button type="button" class="-mr-1.5 grid size-9 cursor-pointer place-items-center rounded-lg text-muted transition-colors hover:bg-elevated hover:text-highlighted" :aria-label="`Play ${name} again`" @click="again">
        <UIcon name="i-lucide-rotate-ccw" class="size-4" />
      </button>
    </div>
  </article>
</template>
