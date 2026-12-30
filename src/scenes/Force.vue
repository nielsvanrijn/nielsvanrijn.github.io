<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import PsychicForce from '../ui-vue/labs/effects/psychic-force/PsychicForce.vue'

const up = ref(false)
const fx = useTemplateRef<InstanceType<typeof PsychicForce>>('fx')

function play() {
  up.value = !up.value
  fx.value?.trigger(undefined, { preset: up.value ? 'lift' : 'pulse' })
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <PsychicForce ref="fx" :aura="0.55" :intensity="1.2">
      <div class="grid size-28 place-items-center rounded-3xl bg-linear-160 from-[#a58bff] to-[#5b34d6] text-white">
        <UIcon name="i-lucide-brain" class="size-11 [--icon-stroke:1.5]" />
      </div>
    </PsychicForce>
  </div>
</template>
