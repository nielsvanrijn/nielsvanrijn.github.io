<script setup lang="ts">
import { useTemplateRef } from 'vue'
import Confetti from '../ui-vue/labs/effects/confetti/Confetti.vue'

const KINDS = ['cannon', 'popper', 'rain'] as const
let turn = 0
const fx = useTemplateRef<InstanceType<typeof Confetti>>('fx')
defineExpose({ play: () => fx.value?.trigger(undefined, { kind: KINDS[turn++ % KINDS.length] }) })
</script>

<template>
  <div class="grid h-full place-items-end justify-center pb-8">
    <Confetti ref="fx">
      <div class="tile w-60 p-4">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium text-highlighted">Public beta</span>
          <span class="text-xs text-muted">3 of 3</span>
        </div>
        <div class="mt-4 h-1.5 rounded-full bg-inverted" />
      </div>
    </Confetti>
  </div>
</template>
