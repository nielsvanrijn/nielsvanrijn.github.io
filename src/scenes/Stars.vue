<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import Starlight from '../ui-vue/labs/effects/starlight/Starlight.vue'

const stars = ref(4)
const fx = useTemplateRef<InstanceType<typeof Starlight>>('fx')

function play() {
  stars.value = 5
  fx.value?.trigger()
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <Starlight ref="fx" preset="wish" :intensity="1.4">
      <div class="tile p-5 text-center">
        <div class="flex gap-2">
          <svg v-for="n in 5" :key="n" viewBox="0 0 24 24" class="size-8 transition-colors duration-500" :class="n <= stars ? 'fill-[#ffc94d]' : 'fill-(--ui-bg-accented)'" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" /></svg>
        </div>
        <p class="mt-3 text-xs text-muted">
          Three nights at Casa Luna
        </p>
      </div>
    </Starlight>
  </div>
</template>
