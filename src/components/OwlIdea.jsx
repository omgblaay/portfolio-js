import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { loopRandomly, playOnView, random, spawnDot } from '../lib/sceneMotion.js'

// "Selected work" title: an owl on a branch thinks (head tilts, blinks, looks up), then gets an idea:
// a bulb pops on with rays and sparkles. Afterwards the bulb floats and glows, and the owl blinks now and then.
const HEAD_ORIGIN = '110 98' // neck: the head tilts around it
const BULB = { x: 160, y: 34 }
const SPARK_COLORS = ['#ffe9a8', '#ffd27a', '#fff6d8', '#ffb347']

export default function OwlIdea() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const owl = root.querySelector('.owl-body')
    const head = root.querySelector('.owl-head')
    const lids = root.querySelectorAll('.owl-lid')
    const pupils = root.querySelectorAll('.owl-pupil')
    const eyes = root.querySelectorAll('.owl-eye')
    const bulb = root.querySelector('.owl-bulb')
    const glow = root.querySelector('.owl-glow')
    const rays = root.querySelectorAll('.owl-ray')
    const particles = root.querySelector('.owl-particles')

    return playOnView(root, {
      reduced: () => {
        gsap.set(bulb, { opacity: 1 })
        gsap.set([glow, ...rays], { opacity: .8 })
      },
      build: (state) => {
        let loops = []

        const blink = (tl = gsap.timeline()) => tl
          .to(lids, { scaleY: 1, duration: .07, ease: 'power1.in', transformOrigin: '50% 0%' })
          .to(lids, { scaleY: 0, duration: .12, ease: 'power1.out' })

        // Light sparkles: a ring burst when the idea lands, then single motes rising from the bulb.
        const sparkle = (count, spread) => {
          for (let i = 0; i < count; i++) {
            const angle = random(0, Math.PI * 2)
            const dot = spawnDot(particles, BULB.x, BULB.y, random(.8, 1.9), random(SPARK_COLORS))
            const distance = random(spread * .6, spread)
            gsap.timeline({ onComplete: () => dot.remove() })
              .to(dot, { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance - random(4, 14), duration: random(.7, 1.1), ease: 'power2.out' }, 0)
              .to(dot, { opacity: 0, scale: .3, transformOrigin: 'center', duration: .5, ease: 'power1.in' }, .45)
          }
        }
        const mote = () => {
          if (!state.visible) return
          const dot = spawnDot(particles, BULB.x + random(-10, 10), BULB.y - 6, random(.7, 1.4), random(SPARK_COLORS))
          gsap.set(dot, { opacity: 0 })
          gsap.timeline({ onComplete: () => dot.remove() })
            .to(dot, { opacity: random(.6, 1), duration: .3 })
            .to(dot, { y: random(-34, -56), x: `+=${random(-14, 14)}`, duration: random(1.8, 2.8), ease: 'sine.out' }, 0)
            .to(dot, { opacity: 0, duration: .8 }, '-=.8')
        }

        gsap.set(lids, { scaleY: 0, transformOrigin: '50% 0%' })
        gsap.set(head, { rotation: 0, svgOrigin: HEAD_ORIGIN })
        gsap.set(bulb, { opacity: 0, scale: 0, transformOrigin: '50% 80%' })
        gsap.set([glow, ...rays], { opacity: 0 })
        gsap.set(rays, { scale: .4, transformOrigin: `${BULB.x}px ${BULB.y}px` })

        const timeline = gsap.timeline({ paused: true })
          // Thinking: tilt one way, the other, blink, glance up toward where the idea will appear.
          .to(head, { rotation: -10, duration: .5, ease: 'sine.inOut' })
          .to(pupils, { x: -1.5, y: 1, duration: .3 }, '<')
          .to(head, { rotation: 9, duration: .6, ease: 'sine.inOut' }, '+=.25')
          .to(pupils, { x: 1.5, y: 1, duration: .3 }, '<')
          .add(blink(gsap.timeline()), '+=.15')
          .to(head, { rotation: 4, duration: .35, ease: 'sine.out' })
          .to(pupils, { x: 2.2, y: -2.2, duration: .25 }, '<')
          // Idea!
          .to(bulb, { opacity: 1, scale: 1, duration: .5, ease: 'back.out(2.6)' }, '+=.2')
          .to(glow, { opacity: 1, duration: .25 }, '<.1')
          .to(rays, { opacity: 1, scale: 1, duration: .35, stagger: .03, ease: 'back.out(2)' }, '<')
          .add(() => sparkle(14, 40), '<')
          .to(eyes, { scale: 1.16, transformOrigin: 'center', duration: .18, ease: 'back.out(3)' }, '<')
          .to(owl, { y: -7, duration: .16, ease: 'power2.out' }, '<')
          .to(owl, { y: 0, duration: .4, ease: 'bounce.out' })
          .to(eyes, { scale: 1, duration: .5, ease: 'power2.out' }, '<.2')
          .to(head, { rotation: 0, duration: .5, ease: 'sine.inOut' }, '<')
          // Endless float lives inside the intro timeline, so killing the timeline (replay, unmount) stops it.
          .add(() => {
            loops = [
              loopRandomly(mote, .35, .8),
              loopRandomly(() => { if (state.visible) blink() }, 2.6, 5),
            ]
          })
          .to(bulb, { y: -5, rotation: 4, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1 })
          .to(rays, { y: -5, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '<')
          .to(glow, { opacity: .55, y: -5, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '<')
          .to(owl, { y: -2, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 }, '<')

        return { timeline, cleanup: () => { loops.forEach((loop) => loop.kill()); particles.replaceChildren() } }
      },
    })
  }, [])

  return (
    <div className="title-scene owl-scene" ref={rootRef} aria-hidden="true">
      <svg viewBox="0 0 280 180" role="presentation">
        <defs>
          <radialGradient id="owl-glow-fill">
            <stop offset="0" stopColor="#ffe9a8" stopOpacity=".75" />
            <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="owl-bulb-glass" cx=".4" cy=".35">
            <stop offset="0" stopColor="#fffbe8" />
            <stop offset=".55" stopColor="#ffe08a" />
            <stop offset="1" stopColor="#ffb347" />
          </radialGradient>
        </defs>

        {/* Idea: glow, rays, bulb */}
        <circle className="owl-glow" cx={BULB.x} cy={BULB.y} r="38" fill="url(#owl-glow-fill)" />
        {[-150, -110, -70, -30, 10, 190].map((deg) => {
          const a = deg * Math.PI / 180
          return <path key={deg} className="owl-ray" d={`M${BULB.x + Math.cos(a) * 19} ${BULB.y + Math.sin(a) * 19} L${BULB.x + Math.cos(a) * 28} ${BULB.y + Math.sin(a) * 28}`} stroke="#ffd27a" strokeWidth="2.4" strokeLinecap="round" />
        })}
        <g className="owl-bulb">
          <path d={`M${BULB.x} ${BULB.y - 14} a13 13 0 0 1 7.5 23.6 V${BULB.y + 13} h-15 V${BULB.y + 9.6} A13 13 0 0 1 ${BULB.x} ${BULB.y - 14} Z`} fill="url(#owl-bulb-glass)" />
          <path d={`M${BULB.x - 3} ${BULB.y + 8} V${BULB.y + 1} l3 -4 3 4 V${BULB.y + 8}`} fill="none" stroke="#c9822a" strokeWidth="1.2" strokeLinejoin="round" />
          <rect x={BULB.x - 7} y={BULB.y + 13} width="14" height="4" rx="1.2" fill="#8e8e8e" />
          <rect x={BULB.x - 6} y={BULB.y + 17} width="12" height="3.5" rx="1.2" fill="#6c6c6c" />
          <rect x={BULB.x - 3.5} y={BULB.y + 20.5} width="7" height="2.5" rx="1.2" fill="#4c4c4c" />
        </g>
        <g className="owl-particles" />

        {/* Branch */}
        <path d="M22 160 Q120 150 236 158" stroke="#3a3a3a" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M196 156 q14 -14 30 -12" stroke="#3a3a3a" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="228" cy="143" rx="9" ry="4.5" fill="#2f2f2f" transform="rotate(-24 228 143)" />

        <g className="owl-body">
          {/* Body, wings, belly, feet */}
          <ellipse cx="110" cy="124" rx="31" ry="33" fill="#7c7c7c" />
          <ellipse cx="82" cy="126" rx="11" ry="22" fill="#5f5f5f" transform="rotate(12 82 126)" />
          <ellipse cx="138" cy="126" rx="11" ry="22" fill="#5f5f5f" transform="rotate(-12 138 126)" />
          <ellipse cx="110" cy="131" rx="18" ry="22" fill="#b9b9b9" />
          {[122, 131, 140].map((y) => <path key={y} d={`M103 ${y} l3.5 3 3.5 -3 3.5 3 3.5 -3`} fill="none" stroke="#8e8e8e" strokeWidth="1.3" strokeLinecap="round" />)}
          <path d="M99 155 v5 M103 155 v5 M117 155 v5 M121 155 v5" stroke="#ffb347" strokeWidth="2.6" strokeLinecap="round" />

          <g className="owl-head">
            <path d="M80 70 L76 46 L96 60 Z M140 70 L144 46 L124 60 Z" fill="#6a6a6a" />
            <ellipse cx="110" cy="78" rx="34" ry="27" fill="#8a8a8a" />
            <circle cx="97" cy="79" r="14" fill="#d7d7d7" />
            <circle cx="123" cy="79" r="14" fill="#d7d7d7" />
            {[97, 123].map((cx) => <g key={cx}>
              <g className="owl-eye">
                <circle cx={cx} cy="79" r="9.5" fill="#fff" />
                <circle className="owl-pupil" cx={cx} cy="79" r="5" fill="#111" />
              </g>
              <rect className="owl-lid" x={cx - 10.5} y="69" width="21" height="20.5" rx="10" fill="#8a8a8a" />
            </g>)}
            <path d="M106 88 H114 L110 97 Z" fill="#ffb347" />
          </g>
        </g>
      </svg>
    </div>
  )
}
