<script setup lang="ts">
import { useTemplateRef } from 'vue'
import Fireworks from '../ui-vue/labs/effects/fireworks/Fireworks.vue'

const fx = useTemplateRef<InstanceType<typeof Fireworks>>('fx')
defineExpose({ play: () => fx.value?.trigger() })
</script>

<template>
  <div class="grid h-full place-items-end justify-center pb-8">
    <Fireworks ref="fx" preset="celebrate" engine="chrysanthemum" :spread="190" :palette="['#ffd166', '#ff6b8b', '#6ecbff']">
      <div class="tile flex w-60 items-center gap-3 p-4">
        <span class="grid size-9 place-items-center rounded-full bg-success/15 text-success"><UIcon name="i-lucide-check" class="size-5" /></span>
        <div>
          <p class="text-sm font-medium text-highlighted">
            Paid €174.50
          </p>
          <p class="text-xs text-muted">
            Arrives Tuesday
          </p>
        </div>
      </div>
    </Fireworks>
  </div>
</template>
