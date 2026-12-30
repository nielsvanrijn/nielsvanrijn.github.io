import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { icons } from './scripts/icons.ts'

export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss(), icons()],
  build: { target: ['safari16.4', 'chrome111', 'firefox128'] },
})
