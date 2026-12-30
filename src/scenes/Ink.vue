<script setup lang="ts">
import { useTemplateRef } from 'vue'
import InkSmoke from '../ui-vue/labs/effects/ink-smoke/InkSmoke.vue'

const fx = useTemplateRef<InstanceType<typeof InkSmoke>>('fx')
defineExpose({ play: () => fx.value?.trigger() })
</script>

<template>
  <div class="grid h-full place-items-center pt-6">
    <InkSmoke ref="fx" preset="swirl" :intensity="1.6" :spread="100" :drift="0.35">
      <div class="grid size-20 place-items-center rounded-full bg-inverted text-inverted">
        <UIcon name="i-lucide-mic" class="size-7" />
      </div>
    </InkSmoke>
  </div>
</template>
