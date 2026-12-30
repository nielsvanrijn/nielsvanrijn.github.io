<script setup lang="ts">
import { nextTick, onMounted, ref, useTemplateRef } from 'vue'
import Lasers from '../ui-vue/labs/effects/lasers/Lasers.vue'

const COLORS = ['#ffb84e', '#2f8cff', '#2ee66b', '#ff3b30', '#9b5cff']
const turn = ref(0)
const fx = useTemplateRef<InstanceType<typeof Lasers>>('fx')

function play() {
  turn.value++
  nextTick(() => fx.value?.trigger())
}
onMounted(() => setTimeout(() => fx.value?.trigger(), 400))
defineExpose({ play })
</script>

<template>
  <div class="beams grid h-full place-items-center">
    <Lasers ref="fx" preset="refract" hold :color="COLORS[turn % COLORS.length]" :angle="-14">
      <div class="pane flex h-38 w-66 flex-col justify-between rounded-2xl p-5 sm:w-80">
        <UIcon name="i-hugeicons-saturn-01" class="size-7 text-highlighted" />
        <div>
          <p class="text-base font-medium text-highlighted">
            Leaving orbit at 21:40
          </p>
          <p class="mt-1 text-sm text-toned">
            Next stop: the outer rim of Saturn
          </p>
        </div>
      </div>
    </Lasers>
  </div>
</template>

<style scoped>
.beams { background: radial-gradient(60% 80% at 22% 30%, rgb(96 146 226 / .3), transparent 70%), radial-gradient(50% 80% at 82% 78%, rgb(160 130 220 / .2), transparent 70%); }
.pane { background: linear-gradient(150deg, rgb(255 255 255 / .62), rgb(255 255 255 / .26) 50%, rgb(255 255 255 / .44)); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .75), 0 0 0 1px rgb(20 30 60 / .09), 0 22px 44px -20px rgb(20 30 60 / .3); }
:global(.dark .beams) { background: radial-gradient(55% 80% at 24% 34%, rgb(74 104 160 / .26), transparent 70%), radial-gradient(50% 80% at 82% 78%, rgb(98 76 150 / .2), transparent 70%), #0c0c0f; }
:global(.dark .beams .pane) { background: linear-gradient(150deg, rgb(255 255 255 / .13), rgb(255 255 255 / .045) 48%, rgb(255 255 255 / .08)); box-shadow: inset 0 0 0 1px rgb(255 255 255 / .12), inset 0 1px 0 0 rgb(255 255 255 / .22), 0 24px 48px -20px rgb(0 0 0 / .7); }
</style>
