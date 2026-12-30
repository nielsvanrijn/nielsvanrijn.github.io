<script setup lang="ts">
import { useTemplateRef } from 'vue'
import Topography from '../ui-vue/labs/effects/topography/Topography.vue'

const pin = useTemplateRef<HTMLElement>('pin')
const fx = useTemplateRef<InstanceType<typeof Topography>>('fx')
defineExpose({ play: () => fx.value?.trigger(undefined, { preset: 'rise', target: pin.value! }) })
</script>

<template>
  <Topography ref="fx" survey :density="16" :seed="12" class="grid size-full place-items-center text-toned">
    <span ref="pin" class="grid size-12 place-items-center rounded-full bg-inverted text-inverted">
      <UIcon name="i-lucide-mountain" class="size-5" />
    </span>
  </Topography>
</template>
