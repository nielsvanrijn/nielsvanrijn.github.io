import { readdirSync, readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import type { Plugin } from 'vite'

interface Icon { body: string, width?: number, height?: number }
interface Collection { icons: Record<string, Icon>, aliases?: Record<string, { parent: string }>, width?: number, height?: number }

/** `virtual:icons`: the SVG of every `i-set-name` found in src, so nothing is fetched while the page runs */
export function icons(): Plugin {
  const id = '\0virtual:icons'
  const sets = ['lucide', 'hugeicons', 'logos', 'simple-icons']
  const load = createRequire(import.meta.url)
  return {
    name: 'icons',
    resolveId: name => name === 'virtual:icons' ? id : undefined,
    load(name) {
      if (name !== id) return
      const used = new Set<string>()
      for (const file of readdirSync('src', { recursive: true }) as string[]) {
        if (!/\.(vue|ts)$/.test(file)) continue
        for (const [m] of readFileSync(join('src', file), 'utf8').matchAll(/\bi-(?:lucide|hugeicons|logos|simple-icons)-[a-z0-9-]+/g)) used.add(m)
      }
      const out: Record<string, [string, number, number]> = {}
      for (const set of sets) {
        const all = load(`@iconify-json/${set}/icons.json`) as Collection
        for (const full of used) {
          if (!full.startsWith(`i-${set}-`)) continue
          const key = full.slice(set.length + 3)
          const icon = all.icons[key] ?? all.icons[all.aliases?.[key]?.parent ?? '']
          if (icon) out[full] = [icon.body, icon.width ?? all.width ?? 16, icon.height ?? all.height ?? 16]
          else this.warn(`No icon ${full}`)
        }
      }
      return `export default ${JSON.stringify(out)}`
    },
  }
}
