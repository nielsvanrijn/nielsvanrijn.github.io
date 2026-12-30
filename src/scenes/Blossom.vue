<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import Petals from '../ui-vue/labs/effects/petals/Petals.vue'

const open = ref(false)
const fx = useTemplateRef<InstanceType<typeof Petals>>('fx')

function play() {
  open.value = !open.value
  fx.value?.trigger(undefined, { preset: open.value ? 'bloom' : 'scatter' })
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <Petals ref="fx" hold engine="blossom" :intensity="1.2">
      <div class="flex h-34 w-52 flex-col justify-between rounded-2xl bg-[#235443] p-4 text-white shadow-xl shadow-black/20">
        <p class="text-3xl/none font-semibold tracking-tight">
          Thank<br>you
        </p>
        <p class="text-xs text-white/70">
          From Jonas
        </p>
      </div>
    </Petals>
  </div>
</template>
