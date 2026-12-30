<script setup lang="ts">
import { onMounted, ref, useTemplateRef } from 'vue'
import ClipVideo from './components/ClipVideo.vue'
import EffectCard from './components/EffectCard.vue'
import LiveStage from './components/LiveStage.vue'
import LockPhones from './components/LockPhones.vue'
import { vRest } from './rest'
import GradientFloor from './ui-vue/agentui/motion/gradient-floor/GradientFloor.vue'
import GradientText from './ui-vue/agentui/motion/gradient-text/GradientText.vue'
import TextReveal from './ui-vue/agentui/motion/text-reveal/TextReveal.vue'
import Topography from './ui-vue/labs/effects/topography/Topography.vue'
import MetalText from './ui-vue/librariesdev/surfaces/liquid-metal/MetalText.vue'

const EFFECTS = [
  { name: 'Lasers', slug: 'lasers', wide: true, load: () => import('./scenes/Beams.vue') },
  { name: 'Fire and embers', slug: 'fire-embers', load: () => import('./scenes/Fire.vue') },
  { name: 'Frost', slug: 'frost', load: () => import('./scenes/Ice.vue') },
  { name: 'Electric sparks', slug: 'electric-sparks', load: () => import('./scenes/Electric.vue') },
  { name: 'Liquid pool', slug: 'liquid-pool', load: () => import('./scenes/Tank.vue') },
  { name: 'Petals', slug: 'petals', load: () => import('./scenes/Blossom.vue') },
  { name: 'Caustics', slug: 'caustics', wide: true, load: () => import('./scenes/Pool.vue') },
  { name: 'Molten metal', slug: 'molten-metal', load: () => import('./scenes/Molten.vue') },
  { name: 'Water splash', slug: 'water-splash', load: () => import('./scenes/Water.vue') },
  { name: 'Soap bubbles', slug: 'soap-bubbles', load: () => import('./scenes/Bubbles.vue') },
  { name: 'Fireworks', slug: 'fireworks', load: () => import('./scenes/Rockets.vue') },
  { name: 'Mercury beads', slug: 'mercury-beads', load: () => import('./scenes/Beads.vue') },
  { name: 'Psychic force', slug: 'psychic-force', load: () => import('./scenes/Force.vue') },
  { name: 'Ink smoke', slug: 'ink-smoke', load: () => import('./scenes/Ink.vue') },
  { name: 'Sand and dust', slug: 'sand-dust', load: () => import('./scenes/Sand.vue') },
  { name: 'Starlight', slug: 'starlight', load: () => import('./scenes/Stars.vue') },
  { name: 'Confetti', slug: 'confetti', load: () => import('./scenes/Paper.vue') },
  { name: 'Topography', slug: 'topography', wide: true, load: () => import('./scenes/Survey.vue') },
]
/** On a phone the rest waits behind a button */
const FIRST = 8
const all = ref(false)

const COMPONENTS = [
  { name: 'Glow keyboard', slug: 'agentui/glow-keyboard', wide: true, bleed: true, load: () => import('./ui-vue/agentui/illustrations/glow-keyboard/demo.vue') },
  { name: 'Voice orb', slug: 'agentui/voice-orb', load: () => import('./ui-vue/agentui/illustrations/voice-orb/demo.vue') },
  { name: 'Agent task card', slug: 'agentui/agent-task-card', tall: true, load: () => import('./ui-vue/agentui/agents/agent-task-card/demo.vue') },
  { name: 'Agent graph', slug: 'agentui/agent-graph', wide: true, tall: true, load: () => import('./ui-vue/agentui/agents/agent-graph/demo.vue') },
]

const COLLECTIONS = [
  { slug: 'agentui', name: 'agentui', count: 338, text: 'Unofficial remake of affectUI by Florian Höller, for agent and AI interfaces.' },
  { slug: 'labs', name: 'labs', count: 77, text: 'My own effects, the showcases built on them and six app screens.' },
  { slug: 'untitledui', name: 'untitledui', count: 16, text: 'Unofficial port of parts of the open-source Untitled UI React.' },
  { slug: 'librariesdev', name: 'libraries.dev', count: 9, text: 'Unofficial port of the MIT libraries by Jakub Antalik.' },
]

const GAMES = [
  {
    name: 'Elemental TD', href: 'elemental-td/', clip: 'elemental-td',
    label: 'Towers set runners on fire, soak them and strike the water with lightning',
    text: 'A tower defence about fire, water and electricity. The damage comes from what happens when elements meet.',
  },
  {
    name: 'Power Operator', href: 'power-operator/', clip: 'power-operator', source: 'https://github.com/nielsvanrijn/Power-Operator-Web-Game',
    label: 'A small grid comes back switch by switch until the breaker trips',
    text: 'You run the night desk of a small coastal grid from its control panel. Fourteen shifts, the last with 999 nights to replay.',
  },
]

const browse = useTemplateRef<HTMLElement>('browse')
const calm = ref(false)
const dark = ref(document.documentElement.classList.contains('dark'))
function flip() {
  dark.value = !dark.value
  document.documentElement.classList.toggle('dark', dark.value)
  try {
    localStorage.setItem('theme', dark.value ? 'dark' : 'light')
  }
  catch { /* Storage can be blocked */ }
}
onMounted(() => (calm.value = matchMedia('(prefers-reduced-motion: reduce)').matches))
</script>

<template>
  <header class="absolute inset-x-0 top-0 z-20">
    <nav class="mx-auto flex h-16 max-w-7xl items-center gap-1 px-3 text-sm font-medium text-toned sm:px-6" aria-label="Main">
      <a class="nav" href="#effects">Effects</a>
      <a class="nav" href="#components">Components</a>
      <a class="nav" href="#games">Games</a>
      <a class="nav max-sm:hidden" href="#lock-screens">Lock screens</a>
      <a class="nav ml-auto grid size-9 place-items-center px-0!" href="https://github.com/nielsvanrijn" aria-label="GitHub"><UIcon name="i-simple-icons-github" class="size-4.5" /></a>
      <button type="button" class="nav grid size-9 cursor-pointer place-items-center px-0!" :aria-label="dark ? 'Light theme' : 'Dark theme'" @click="flip">
        <UIcon :name="dark ? 'i-lucide-sun' : 'i-lucide-moon'" class="size-4.5" />
      </button>
    </nav>
  </header>

  <main>
    <Topography class="hero" clear="[data-clear]" :density="14" :seed="41" :speed="calm ? 0 : 1" color="var(--contour)">
      <div class="mx-auto flex min-h-[min(100svh,860px)] max-w-7xl flex-col justify-center px-4 pt-24 pb-20 sm:px-6">
        <div class="max-w-xl">
          <h1 data-clear class="text-[2.5rem]/[1.15] font-semibold sm:text-[3.25rem]/[1.15]">
            <MetalText :paused="calm" :reflection-targets="[{ ref: browse, strength: 0.7 }]" class="text-highlighted dark:text-[#e2e2e2]">
              Niels van Rijn
            </MetalText>
          </h1>
          <p data-clear class="mt-1 text-lg text-muted">
            Creative developer
          </p>
          <TextReveal
            data-clear
            text="I love building accessible, pixel-perfect interfaces that merge thoughtful design with solid engineering. This is where I keep what I make for fun: effects, Vue components, two games and lock screens for your iPhone."
            :delay="250"
            :stagger="16"
            class="mt-7 text-lg/relaxed text-pretty text-toned"
          />
          <div class="bio mt-4 space-y-4 text-lg/relaxed text-pretty text-toned">
            <p data-clear>
              By day I work at <a href="https://sevenlab.nl/">Sevenlab</a>, where with a great team we build towards a future where people are central.
            </p>
            <p data-clear>
              The rest of my time goes to my wife and our golden retriever, to running, and to sinking countless hours into <a href="https://factorio.com/">management games</a>.
            </p>
          </div>
          <div data-clear class="bio mt-8 flex flex-wrap gap-2.5">
            <a ref="browse" class="btn solid" href="#effects">See the effects</a>
            <a class="btn soft" href="#games">Play a game</a>
          </div>
        </div>
      </div>
    </Topography>

    <section id="effects" class="wrap" aria-labelledby="effects-title">
      <div class="head">
        <h2 id="effects-title" v-rest class="title">
          Eighteen effects, <GradientText>all live.</GradientText>
        </h2>
        <p class="lead">
          These are the components themselves, not recordings. Press one to set it off.
        </p>
      </div>
      <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <EffectCard
          v-for="(e, i) in EFFECTS"
          :key="e.slug"
          :name="e.name"
          :slug="e.slug"
          :load="e.load"
          :class="[e.wide && 'lg:col-span-2', i >= FIRST && !all && 'max-sm:hidden']"
        />
      </div>
      <button v-if="!all" type="button" class="btn soft mx-auto mt-5 sm:hidden" @click="all = true">
        Show all eighteen
      </button>
    </section>

    <section id="components" class="wrap" aria-labelledby="components-title">
      <div class="head">
        <TextReveal id="components-title" as="h2" class="title" text="440 components for Vue." once />
        <p class="lead">
          Together they are ui-vue, built on Nuxt UI. Each one has a live preview, its code and its props, and also runs in plain Vue.
        </p>
        <div class="mt-6 flex flex-wrap gap-2.5">
          <a class="btn solid" href="ui-vue/">Browse ui-vue</a>
          <a class="btn soft" href="https://github.com/nielsvanrijn/ui-vue">Source</a>
        </div>
      </div>
      <div class="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        <article v-for="c in COMPONENTS" :key="c.slug" class="card flex flex-col" :class="c.wide && 'md:col-span-2'">
          <LiveStage :load="c.load" class="grid grid-cols-[minmax(0,1fr)] items-center *:w-full" :class="[c.tall ? 'h-[560px] sm:h-[600px]' : 'h-[430px] sm:h-[520px]', !c.bleed && 'px-3 sm:px-6']" />
          <h3 class="px-4 pt-2 pb-4 text-sm font-medium text-highlighted">
            <a :href="`ui-vue/${c.slug}`" class="inline-flex items-center gap-1.5 rounded outline-offset-4 hover:underline hover:underline-offset-4">{{ c.name }}<UIcon name="i-lucide-arrow-up-right" class="size-3.5 text-dimmed" /></a>
          </h3>
        </article>
      </div>
      <ul class="mt-10 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="c in COLLECTIONS" :key="c.slug">
          <a :href="`ui-vue/${c.slug}`" class="flex items-baseline gap-2 font-medium text-highlighted hover:underline hover:underline-offset-4">{{ c.name }} <span class="text-sm font-normal text-muted tabular-nums">{{ c.count }}</span></a>
          <p class="mt-1 text-sm/relaxed text-pretty text-muted">
            {{ c.text }}
          </p>
        </li>
      </ul>
    </section>

    <section id="games" class="wrap" aria-labelledby="games-title">
      <div class="head">
        <TextReveal id="games-title" as="h2" class="title" text="Two games to play right now." once />
      </div>
      <div class="grid gap-3 lg:grid-cols-2">
        <article v-for="g in GAMES" :key="g.name" class="card flex flex-col p-2">
          <ClipVideo class="overflow-hidden rounded-[14px]" :src="`media/${g.clip}.mp4`" :poster="`media/${g.clip}.jpg`" :label="`${g.name}: ${g.label}`" />
          <div class="flex flex-1 flex-col items-start p-4 sm:p-5">
            <h3 class="text-2xl font-semibold tracking-tight text-highlighted">
              {{ g.name }}
            </h3>
            <p class="mt-2 max-w-lg flex-1 text-pretty text-muted">
              {{ g.text }}
            </p>
            <div class="mt-5 flex gap-2.5">
              <a class="btn solid" :href="g.href">Play {{ g.name }}</a>
              <a v-if="g.source" class="btn soft" :href="g.source">Source</a>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section id="lock-screens" class="wrap" aria-labelledby="lock-title">
      <div class="head">
        <TextReveal id="lock-title" as="h2" class="title" text="Lock screens that wake up with you." once />
        <p class="lead">
          iPhone wallpapers that move when you wake the phone. Pick an effect and tune it; your browser makes the Live Photo at the size of your screen. For iOS 17 and later.
        </p>
        <div class="mt-6 flex flex-wrap gap-2.5">
          <a class="btn solid" href="iOS-wallpapers/">Make a lock screen</a>
          <a class="btn soft" href="https://github.com/nielsvanrijn/iOS-wallpapers">Source</a>
        </div>
      </div>
      <LockPhones />
    </section>
  </main>

  <footer v-rest>
    <GradientFloor class="floor h-[420px]">
      <div class="flex h-full flex-col items-center justify-start gap-6 px-4 pt-16 text-center">
        <p class="text-3xl font-semibold tracking-tight text-highlighted">
          There is more.
        </p>
        <div class="flex flex-wrap justify-center gap-2.5">
          <a class="btn solid" href="https://github.com/nielsvanrijn"><UIcon name="i-simple-icons-github" class="size-4" />GitHub</a>
          <a class="btn soft" href="https://nielsvanrijn.nl/">Blog</a>
        </div>
      </div>
    </GradientFloor>
  </footer>
</template>
