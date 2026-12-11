import { useEffect, useRef } from 'react'
import { sitePath } from '../lib/paths.js'

// A polaroid hanging on a wall pin. The pin sits left of centre, so the photo rests a little tilted
// (its heavier right side drops) and swings around that point like a damped pendulum.
const REST_ANGLE = 3.5 // degrees; positive = clockwise, the right side hangs lower
const STIFFNESS = 38 // pull back toward the rest angle
const DAMPING = 2.6 // how quickly a swing dies out
const MAX_ANGLE = 24

export default function PinnedPolaroid({ src, alt, children }) {
  const frameRef = useRef(null)

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return undefined
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    frame.style.setProperty('--swing', `${REST_ANGLE}deg`)
    if (reduceMotion) return undefined

    let angle = REST_ANGLE
    let velocity = 0
    let raf = 0
    let last = 0
    let visible = false
    let lastScroll = window.scrollY
    const started = performance.now()

    const render = (time) => {
      const idle = (time - started) / 1000
      // Small drift in depth so it never looks frozen, even at rest.
      const tiltX = Math.sin(idle * .9) * 2.2
      const tiltY = (angle - REST_ANGLE) * -.9 + Math.sin(idle * .6) * 3
      frame.style.setProperty('--swing', `${angle.toFixed(3)}deg`)
      frame.style.setProperty('--tilt-x', `${tiltX.toFixed(3)}deg`)
      frame.style.setProperty('--tilt-y', `${tiltY.toFixed(3)}deg`)
    }

    const step = (time) => {
      raf = 0
      const dt = Math.min(.032, last ? (time - last) / 1000 : .016)
      last = time
      const acceleration = -STIFFNESS * (angle - REST_ANGLE) - DAMPING * velocity
      velocity += acceleration * dt
      angle = Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, angle + velocity * dt))
      render(time)
      if (visible) raf = requestAnimationFrame(step)
    }
    const run = () => { if (!raf && visible) { last = 0; raf = requestAnimationFrame(step) } }

    // Velocity cap of 180°/s peaks around 21°, so even fast scrolling never hits the MAX_ANGLE wall.
    const push = (amount) => { velocity = Math.max(-180, Math.min(180, velocity + amount)); run() }

    // Click: a flick away from where it was hit. Hitting right of the pin pushes the right side up.
    const onClick = (event) => {
      const bounds = frame.getBoundingClientRect()
      const pinX = bounds.left + bounds.width * .38
      const side = event.clientX >= pinX ? -1 : 1
      push(side * (120 + Math.random() * 40))
    }
    // Scroll: the wall moves, the photo lags behind. Faster scrolling, bigger swing.
    const onScroll = () => {
      const delta = window.scrollY - lastScroll
      lastScroll = window.scrollY
      if (visible) push(Math.max(-40, Math.min(40, delta * .35)))
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) { lastScroll = window.scrollY; run() }
    })
    observer.observe(frame)
    frame.addEventListener('click', onClick)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      frame.removeEventListener('click', onClick)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="polaroid-hanger">
      <img className="polaroid-pin" src={sitePath("media/pin.webp")} alt="" aria-hidden="true" width="82" height="120" />
      <figure className="polaroid" ref={frameRef}>
        <img src={src} alt={alt} loading="lazy" />
        {children && <figcaption>{children}</figcaption>}
      </figure>
    </div>
  )
}
