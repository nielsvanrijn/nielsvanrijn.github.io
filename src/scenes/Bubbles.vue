<script setup lang="ts">
import { useTemplateRef } from 'vue'
import BubbleButton from '../ui-vue/labs/effects/soap-bubbles/BubbleButton.vue'
import SoapBubbles from '../ui-vue/labs/effects/soap-bubbles/SoapBubbles.vue'

const fx = useTemplateRef<InstanceType<typeof SoapBubbles>>('fx')
defineExpose({ play: () => fx.value?.trigger() })
</script>

<template>
  <div class="grid h-full place-items-end justify-center pb-10">
    <SoapBubbles ref="fx" preset="grand" :spread="210" :seed="4">
      <BubbleButton icon="i-lucide-wind" aria-label="Blow bubbles" :size="72" :seed="4" />
    </SoapBubbles>
  </div>
</template>
