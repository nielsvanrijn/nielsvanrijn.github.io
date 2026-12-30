import { onBeforeUnmount, onMounted } from 'vue'

/** A preview that takes turns: `ready` says whether it can play now, `play` starts it */
export interface Turn { ready: () => boolean, play: () => void }

const GAP = 1300
const REST = 5200

const waiting = new Map<Turn, number>()
let clock: ReturnType<typeof setInterval> | undefined

/** One preview starts at a time, the one that rested longest first, so the wall never goes off all at once */
function next() {
  if (document.hidden) return
  const now = performance.now()
  const [turn] = [...waiting].filter(([t, at]) => now - at > REST && t.ready()).sort((a, b) => a[1] - b[1])[0] ?? []
  if (!turn) return
  waiting.set(turn, now)
  turn.play()
}

export function useTurns(turn: Turn) {
  onMounted(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    waiting.set(turn, -REST)
    clock ??= setInterval(next, GAP)
  })
  onBeforeUnmount(() => {
    waiting.delete(turn)
    if (waiting.size) return
    clearInterval(clock)
    clock = undefined
  })
  /** After a press the preview goes to the back of the queue */
  return () => {
    if (waiting.has(turn)) waiting.set(turn, performance.now())
  }
}
