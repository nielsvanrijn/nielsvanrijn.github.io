<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import Frost from '../ui-vue/labs/effects/frost/Frost.vue'

const frozen = ref(false)
const fx = useTemplateRef<InstanceType<typeof Frost>>('fx')

function play() {
  frozen.value = !frozen.value
  fx.value?.trigger(undefined, { preset: frozen.value ? 'freeze' : 'shatter' })
}
defineExpose({ play })
</script>

<template>
  <div class="grid h-full place-items-center">
    <Frost ref="fx" hold>
      <div class="flex h-36 w-57 flex-col justify-between rounded-2xl bg-linear-150 from-[#ec5a2c] to-[#b9350f] p-4 text-white shadow-xl shadow-black/20">
        <div class="flex items-center justify-between text-sm font-medium">
          Harbour
          <UIcon name="i-lucide-nfc" class="size-5 opacity-80" />
        </div>
        <div>
          <p class="font-mono text-sm tracking-wider">
            •••• 4821
          </p>
          <p class="mt-1 text-xs opacity-80">
            Mila Jansen
          </p>
        </div>
      </div>
    </Frost>
  </div>
</template>
