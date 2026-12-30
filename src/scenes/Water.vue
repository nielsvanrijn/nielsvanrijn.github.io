<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import WaterSplash from '../ui-vue/labs/effects/water-splash/WaterSplash.vue'

const moist = ref(38)
const fx = useTemplateRef<InstanceType<typeof WaterSplash>>('fx')

function play() {
  moist.value = moist.value > 80 ? 24 : moist.value + 22
  fx.value?.trigger(undefined, { preset: moist.value > 80 ? 'splash' : 'rain' })
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center pt-10">
    <WaterSplash ref="fx" :spread="80" :intensity="1.4" color="#5cbcf5">
      <div class="tile w-60 p-4">
        <div class="flex items-center justify-between">
          <span class="text-sm font-medium text-highlighted">Monstera</span>
          <span class="text-xs text-muted tabular-nums">{{ moist }}% moist</span>
        </div>
        <div class="mt-4 h-1.5 overflow-hidden rounded-full bg-accented">
          <div class="h-full rounded-full bg-[#5cbcf5] transition-[width] duration-700" :style="{ width: `${moist}%` }" />
        </div>
      </div>
    </WaterSplash>
  </div>
</template>
