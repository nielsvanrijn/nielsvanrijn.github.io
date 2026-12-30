<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import ElectricSparks from '../ui-vue/labs/effects/electric-sparks/ElectricSparks.vue'

const on = ref(false)
const fx = useTemplateRef<InstanceType<typeof ElectricSparks>>('fx')

function play() {
  on.value = !on.value
  fx.value?.trigger()
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <ElectricSparks ref="fx" color="#a48bff" :intensity="1.5" :spread="90">
      <div class="flex h-18 w-32 rounded-full p-1.5 transition-colors duration-300" :class="on ? 'bg-[#7a5cf0]' : 'bg-accented'">
        <span class="grid size-15 place-items-center rounded-full bg-white text-zinc-900 shadow-md transition-transform duration-300 ease-out" :class="on && 'translate-x-14'">
          <UIcon name="i-lucide-zap" class="size-6" />
        </span>
      </div>
    </ElectricSparks>
  </div>
</template>
