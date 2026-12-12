import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SVG_NS = 'http://www.w3.org/2000/svg'
export const random = gsap.utils.random

// Shared setup for the small section-title scenes (forge, wrench, owl).
// `build(state)` returns { timeline, cleanup? }: the intro timeline (created paused) plays once when the scene
// scrolls into view, and again from the start on click. `state.visible` tells idle loops (embers, glints)
// whether spawning anything is worth it. `reduced()` sets the still frame for reduced motion.
const INTRO_SPEED = .8 // a touch slower than authored

export function playOnView(root, { build, reduced }) {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: reduce)', () => { reduced?.() })
  media.add('(prefers-reduced-motion: no-preference)', () => {
    const state = { visible: false }
    let scene = null
    const start = () => {
      scene = build(state)
      scene.timeline.timeScale(INTRO_SPEED)
      return scene
    }
    // Replay: stop idle loops and every tween in the scene, wipe GSAP's inline transforms, build fresh.
    const replay = () => {
      // Kill the old intro too: mid-intro its pending callbacks would otherwise start a second set of idle loops.
      scene?.timeline.kill()
      scene?.cleanup?.()
      const nodes = [root, ...root.querySelectorAll('*')]
      gsap.killTweensOf(nodes)
      gsap.set(nodes, { clearProps: 'transform,opacity' })
      start().timeline.play()
    }

    start()
    const trigger = ScrollTrigger.create({
      trigger: root,
      start: 'top 85%',
      end: 'bottom top',
      onToggle: (self) => { state.visible = self.isActive },
      onEnter: () => scene.timeline.play(),
    })
    state.visible = trigger.isActive
    if (state.visible) scene.timeline.play()
    root.addEventListener('click', replay)
    return () => {
      root.removeEventListener('click', replay)
      trigger.kill()
      scene?.cleanup?.()
    }
  })
  return () => media.revert()
}

// A throwaway particle circle; the caller animates it and removes it when done.
export function spawnDot(layer, x, y, radius, fill) {
  const dot = document.createElementNS(SVG_NS, 'circle')
  dot.setAttribute('cx', x)
  dot.setAttribute('cy', y)
  dot.setAttribute('r', radius)
  dot.setAttribute('fill', fill)
  layer.appendChild(dot)
  return dot
}

// Repeats `fn` at random intervals until killed; returns { kill }.
export function loopRandomly(fn, min, max) {
  let call = null
  const next = () => { fn(); call = gsap.delayedCall(random(min, max), next) }
  call = gsap.delayedCall(random(min, max), next)
  return { kill: () => call?.kill() }
}
