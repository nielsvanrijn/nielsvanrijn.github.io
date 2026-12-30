<script setup lang="ts">
import { useTemplateRef } from 'vue'
import FireEmbers from '../ui-vue/labs/effects/fire-embers/FireEmbers.vue'

const fx = useTemplateRef<InstanceType<typeof FireEmbers>>('fx')
defineExpose({ play: () => fx.value?.trigger(undefined, { preset: 'blaze', intensity: 1.3 }) })
</script>

<template>
  <div class="grid h-full place-items-center pt-14">
    <FireEmbers ref="fx" :smoulder="0.6">
      <div class="tile flex w-60 items-center gap-3 p-4">
        <UIcon name="i-lucide-flame" class="size-8 text-warning" />
        <div>
          <p class="text-sm font-medium text-highlighted">
            41-day streak
          </p>
          <p class="text-xs text-muted">
            Keep it burning
          </p>
        </div>
      </div>
    </FireEmbers>
  </div>
</template>
