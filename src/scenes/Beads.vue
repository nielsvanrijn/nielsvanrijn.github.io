<script setup lang="ts">
import { useTemplateRef } from 'vue'
import MercuryBeads from '../ui-vue/labs/effects/mercury-beads/MercuryBeads.vue'

const fx = useTemplateRef<InstanceType<typeof MercuryBeads>>('fx')
defineExpose({ play: () => fx.value?.trigger() })
</script>

<template>
  <div class="grid h-full place-items-center">
    <MercuryBeads ref="fx" liquid="copper" preset="grand" :press="false" :seed="7" :spread="70">
      <div class="flex h-30 w-56 flex-col justify-between rounded-2xl p-4">
        <p class="text-4xl/none font-semibold tracking-tight">
          €10
        </p>
        <p class="text-sm font-medium">
          off your next order
        </p>
      </div>
    </MercuryBeads>
  </div>
</template>
