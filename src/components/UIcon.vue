<script setup lang="ts">
import icons from 'virtual:icons'
import { computed } from 'vue'

const props = defineProps<{ name?: string }>()
const icon = computed(() => icons[props.name ?? ''])
const set = computed(() => /^i-(lucide|hugeicons|logos|simple-icons)/.exec(props.name ?? '')?.[1])
</script>

<template>
  <!-- eslint-disable-next-line vue/no-v-html -->
  <svg v-if="icon" class="iconify shrink-0" :class="`iconify--${set}`" width="1em" height="1em" :viewBox="`0 0 ${icon[1]} ${icon[2]}`" aria-hidden="true" v-html="icon[0]" />
</template>
