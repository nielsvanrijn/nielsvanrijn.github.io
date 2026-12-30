<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import MoltenMetal from '../ui-vue/labs/effects/molten-metal/MoltenMetal.vue'
import type { LiquidName } from '../ui-vue/labs/effects/molten-metal/liquids'

const METALS: LiquidName[] = ['gold', 'mercury', 'petrol', 'rose', 'lagoon']
const turn = ref(-1)
const fx = useTemplateRef<InstanceType<typeof MoltenMetal>>('fx')

function play() {
  turn.value++
  fx.value?.trigger(undefined, { preset: 'light' })
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <MoltenMetal ref="fx" :liquid="METALS[Math.max(0, turn) % METALS.length]" :seed="3">
      <div class="flex h-20 w-56 items-center justify-center gap-3 rounded-full text-xl font-semibold">
        <UIcon name="i-lucide-coffee" class="size-6" />Brew
      </div>
    </MoltenMetal>
  </div>
</template>
