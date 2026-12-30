import '@fontsource-variable/inter/wght.css'
// Before the components, so that Tailwind's layers come in its own order
import './style.css'
import { createApp } from 'vue'
import App from './App.vue'
import UIcon from './components/UIcon.vue'

createApp(App).component('UIcon', UIcon).mount('#app')
