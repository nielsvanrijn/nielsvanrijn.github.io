// Builds both games from their own folders next to this one into public/
import { execFileSync } from 'node:child_process'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

for (const [from, to] of [['power-operator', 'power-operator'], ['elemental-td', 'elemental-td']]) {
  execFileSync('pnpm', ['exec', 'vite', 'build', '--base', './', '--outDir', resolve('public', to), '--emptyOutDir'], { cwd: resolve('..', from), stdio: 'inherit' })
}
// Its licence asks for the notice to travel along
copyFileSync('../power-operator/THIRD-PARTY.md', 'public/power-operator/THIRD-PARTY.md')
