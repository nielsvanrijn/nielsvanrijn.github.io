<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import SandDust from '../ui-vue/labs/effects/sand-dust/SandDust.vue'

const gone = ref(false)
const fx = useTemplateRef<InstanceType<typeof SandDust>>('fx')

function play() {
  gone.value = !gone.value
  fx.value?.trigger(undefined, { preset: gone.value ? 'dissolve' : 'restore' })
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <SandDust ref="fx">
      <div class="tile w-60 p-4">
        <div class="flex items-center gap-3">
          <span class="grid size-9 place-items-center rounded-full bg-[#e0a458] text-[#3b2407]"><UIcon name="i-lucide-sailboat" class="size-5" /></span>
          <div>
            <p class="text-sm font-medium text-highlighted">
              Noor Haddad
            </p>
            <p class="text-xs text-muted">
              Yesterday, 18:42
            </p>
          </div>
        </div>
        <p class="mt-3 text-sm">
          The dunes were worth every step.
        </p>
      </div>
    </SandDust>
  </div>
</template>
