<script setup lang="ts">
import { useTemplateRef } from 'vue'
import Caustics from '../ui-vue/labs/effects/caustics/Caustics.vue'

const fx = useTemplateRef<InstanceType<typeof Caustics>>('fx')
const host = useTemplateRef<HTMLElement>('host')

function play() {
  const r = host.value!.getBoundingClientRect()
  fx.value?.trigger({ x: r.left + r.width * (0.2 + Math.random() * 0.6), y: r.top + r.height * (0.2 + Math.random() * 0.6) }, { preset: 'ripple' })
}
defineExpose({ play })
</script>

<template>
  <div ref="host" class="h-full">
    <Caustics ref="fx" hold color="#56cfe1" :spread="0" :seed="1" class="size-full">
      <div class="flex size-full flex-col justify-end bg-[#e9f8fa] p-6 dark:bg-[#0d1c22]">
        <p class="text-5xl font-semibold tracking-tight text-highlighted">
          36°
        </p>
        <p class="mt-1 text-sm text-toned">
          Morning in the thermal pool
        </p>
      </div>
    </Caustics>
  </div>
</template>
