<script setup lang="ts">
import { ref } from 'vue'
import LiquidPool from '../ui-vue/labs/effects/liquid-pool/LiquidPool.vue'

const LEVELS = [42, 74, 58, 91, 26]
const turn = ref(0)
defineExpose({ play: () => turn.value++ })
</script>

<template>
  <div class="grid h-full place-items-center">
    <LiquidPool :level="LEVELS[turn % LEVELS.length]! / 100" liquid="petrol" :seed="3">
      <div class="tile flex h-48 w-60 flex-col justify-between p-5">
        <p class="text-sm font-medium text-toned">
          Battery
        </p>
        <p class="text-4xl font-semibold tracking-tight text-highlighted tabular-nums">
          {{ LEVELS[turn % LEVELS.length] }}%
        </p>
      </div>
    </LiquidPool>
  </div>
</template>
