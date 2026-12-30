import type { Directive } from 'vue'

const stops = new WeakMap<Element, () => void>()

/** `v-rest`: the endless keyframes inside only run while the element is on screen */
export const vRest: Directive<HTMLElement> = {
  mounted(el) {
    let resting = false
    const pause = () => {
      for (const a of el.getAnimations({ subtree: true })) {
        const effect = a.effect as KeyframeEffect | null
        if (a instanceof CSSAnimation && effect?.getTiming().iterations === Infinity) effect.target?.setAttribute('data-rest', '')
      }
    }
    // Something that mounts or starts while out of view has to rest as well
    const started = () => resting && pause()
    el.addEventListener('animationstart', started)
    const io = new IntersectionObserver((all) => {
      resting = !all.at(-1)!.isIntersecting
      if (resting) pause()
      else for (const e of [el, ...el.querySelectorAll('[data-rest]')]) e.removeAttribute('data-rest')
    })
    io.observe(el)
    stops.set(el, () => {
      io.disconnect()
      el.removeEventListener('animationstart', started)
    })
  },
  beforeUnmount: el => stops.get(el)?.(),
}
