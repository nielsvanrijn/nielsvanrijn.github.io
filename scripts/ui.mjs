// Copies the components this page shows from the last commit of ../ui-vue into src/ui-vue
import { execSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const FROM = '../ui-vue'
const TO = 'src/ui-vue'
const WANTED = [
  'device.ts', 'motion.ts', 'types.ts', 'icons.css',
  'labs/effects',
  'librariesdev/LICENSE', 'librariesdev/surfaces/liquid-metal', 'librariesdev/agents/bot-avatars',
  'agentui/LICENSE', 'agentui/agents/_shared',
  ...['gradient-text', 'text-reveal', 'gradient-floor'].map(n => `agentui/motion/${n}`),
  ...['glow-keyboard', 'voice-orb', 'layer-stack'].map(n => `agentui/illustrations/${n}`),
  ...['agent-graph', 'agent-task-card', 'agent-island'].map(n => `agentui/agents/${n}`),
]
/** Their demos play by themselves, so the page shows them as they are */
const DEMOS = ['glow-keyboard', 'voice-orb', 'agent-graph', 'agent-task-card', 'agent-island']

rmSync(TO, { recursive: true, force: true })
mkdirSync(TO, { recursive: true })
execSync(`git -C ${FROM} archive HEAD ${WANTED.map(p => `ui/${p}`).join(' ')} | tar -x --strip-components 1 -C ${TO}`)
for (const file of readdirSync(TO, { recursive: true })) {
  const unused = /(\.md|meta\.ts)$/.test(file) || (file.endsWith('demo.vue') && !DEMOS.some(d => file.includes(`/${d}/`)))
  if (unused) rmSync(join(TO, file))
}
// On the docs site a preview wakes a little early; with this many on one page they wait until they are in view
let strict = 0
for (const file of readdirSync(TO, { recursive: true })) {
  if (!/\.(ts|vue)$/.test(file)) continue
  const code = readFileSync(join(TO, file), 'utf8')
  const next = code.replace(/rootMargin: '\d+px'/g, `rootMargin: '0px'`)
  if (next === code) continue
  writeFileSync(join(TO, file), next)
  strict++
}
if (!strict) throw new Error('No rootMargin found: check when the previews start')
const commit = execSync(`git -C ${FROM} rev-parse --short HEAD`).toString().trim()
writeFileSync(join(TO, 'README.md'), `Copied from [ui-vue](https://github.com/nielsvanrijn/ui-vue) at \`${commit}\` by \`pnpm ui\`. Unchanged, except that nothing starts before it is in view. Do not edit here; change them there and copy again.\n`)
