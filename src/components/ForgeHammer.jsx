import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Blacksmith scene for the "Where I've worked" title: four strikes on a hot blade, sparks on each hit,
// then the hammer lifts away and floats while embers drift up from the metal.
const PIVOT = '240 92' // where the hand holds the handle; the hammer rotates around it
const STRIKE = { x: 130, y: 113 } // hammer face meets the blade here
const RAISED = 34 // degrees; positive lifts the head (it sits left of the pivot)
const SPARK_COLORS = ['#ffd27a', '#ffb347', '#ff8a2a', '#fff1c9']

const random = gsap.utils.random

export default function ForgeHammer() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const hammer = root.querySelector('.forge-hammer')
    const glow = root.querySelectorAll('.forge-glow')
    const particles = root.querySelector('.forge-particles')
    const svgNs = 'http://www.w3.org/2000/svg'

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(hammer, { rotation: 18, svgOrigin: PIVOT })
      gsap.set(glow, { opacity: .35 })
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      let emberCall = null
      let visible = false

      const spawn = (radius, color) => {
        const dot = document.createElementNS(svgNs, 'circle')
        dot.setAttribute('r', radius)
        dot.setAttribute('cx', STRIKE.x)
        dot.setAttribute('cy', STRIKE.y)
        dot.setAttribute('fill', color)
        particles.appendChild(dot)
        return dot
      }

      // Hit sparks: thrown up and out, then pulled down by "gravity" while they burn out.
      const burst = (strength) => {
        for (let i = 0; i < 12 + strength * 4; i++) {
          const dot = spawn(random(.9, 2.2), gsap.utils.random(SPARK_COLORS))
          const angle = random(-172, -8) * Math.PI / 180
          const distance = random(26, 70) * (.7 + strength * .15)
          const dx = Math.cos(angle) * distance
          const rise = Math.sin(angle) * distance
          const duration = random(.45, .85)
          gsap.timeline({ onComplete: () => dot.remove() })
            .to(dot, { x: dx, duration, ease: 'power1.out' }, 0)
            .to(dot, { y: rise, duration: duration * .45, ease: 'power2.out' }, 0)
            .to(dot, { y: rise + random(18, 40), duration: duration * .55, ease: 'power2.in' }, duration * .45)
            .to(dot, { opacity: 0, scale: .2, transformOrigin: 'center', duration: duration * .5, ease: 'power1.in' }, duration * .5)
        }
      }

      // Idle embers: slow, wobbling rise from the cooling metal.
      const ember = () => {
        if (visible) {
          const dot = spawn(random(.8, 1.6), gsap.utils.random(SPARK_COLORS))
          gsap.set(dot, { x: random(-34, 34), opacity: 0 })
          gsap.timeline({ onComplete: () => dot.remove() })
            .to(dot, { opacity: random(.6, 1), duration: .3 })
            .to(dot, { y: random(-70, -110), x: `+=${random(-18, 18)}`, duration: random(2.2, 3.4), ease: 'sine.out' }, 0)
            .to(dot, { opacity: 0, duration: 1 }, '-=1')
        }
        emberCall = gsap.delayedCall(random(.25, .6), ember)
      }

      gsap.set(hammer, { rotation: RAISED, svgOrigin: PIVOT })
      gsap.set(glow, { opacity: .25 })

      const strike = (tl, strength, rest) => tl
        .to(hammer, { rotation: 0, duration: .15, ease: 'power3.in' })
        .add(() => burst(strength))
        .to(glow, { opacity: 1, duration: .05 }, '<')
        .to(root, { x: random(-1.5, 1.5), y: 1.5, duration: .05, yoyo: true, repeat: 1 }, '<')
        .to(glow, { opacity: .6, duration: .4 }, '>')
        .to(hammer, { rotation: RAISED, duration: .42, ease: 'power2.out' }, '<-.05')
        .to({}, { duration: rest })

      const tl = gsap.timeline({ paused: true })
      strike(tl, 1, .12)
      strike(tl, 1, .12)
      strike(tl, 1.4, .18)
      strike(tl, 2, 0)
      // Lift away and hover; the blade keeps a dim glow while it cools.
      tl.to(hammer, { rotation: 20, y: -10, duration: .9, ease: 'power2.out' })
        .to(glow, { opacity: .4, duration: 2.4, ease: 'sine.out' }, '<')
        .add(() => {
          gsap.to(hammer, { y: -16, rotation: 23, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
          gsap.to(glow, { opacity: .3, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })
          ember()
        })

      const trigger = ScrollTrigger.create({
        trigger: root,
        start: 'top 85%',
        end: 'bottom top',
        onToggle: (self) => { visible = self.isActive },
        onEnter: () => tl.play(),
      })
      visible = trigger.isActive
      if (visible) tl.play()

      return () => {
        emberCall?.kill()
        trigger.kill()
        particles.replaceChildren()
      }
    })

    return () => media.revert()
  }, [])

  return (
    <div className="forge" ref={rootRef} aria-hidden="true">
      <svg viewBox="0 0 280 180" role="presentation">
        <defs>
          <linearGradient id="forge-steel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9a9a9a" />
            <stop offset=".5" stopColor="#5c5c5c" />
            <stop offset="1" stopColor="#2c2c2c" />
          </linearGradient>
          <linearGradient id="forge-blade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9d9d9" />
            <stop offset="1" stopColor="#7d7d7d" />
          </linearGradient>
          <radialGradient id="forge-heat">
            <stop offset="0" stopColor="#fff1c9" />
            <stop offset=".35" stopColor="#ffb347" />
            <stop offset="1" stopColor="#ff5a1f" stopOpacity="0" />
          </radialGradient>
          <filter id="forge-blur" x="-50%" y="-200%" width="200%" height="500%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <ellipse cx="128" cy="168" rx="96" ry="6" fill="#00000022" />
        {/* Anvil */}
        <path d="M30 118 Q52 128 74 128 L82 134 H176 L186 128 H222 V120 H30 Z" fill="#1c1c1c" />
        <path d="M96 134 H162 L156 150 H176 V164 H82 V150 H102 Z" fill="#141414" />
        <path d="M30 118 H222 V121 H30 Z" fill="#3a3a3a" />

        {/* Blade on the anvil face: steel, a heat glow where it is struck, guard and grip */}
        <path d="M44 116.5 L60 112.5 H198 V120 H60 Z" fill="url(#forge-blade)" />
        <ellipse className="forge-glow" cx="130" cy="116" rx="44" ry="9" fill="url(#forge-heat)" filter="url(#forge-blur)" />
        <ellipse className="forge-glow" cx="130" cy="116.3" rx="30" ry="3.6" fill="url(#forge-heat)" />
        <rect x="198" y="107" width="5" height="18" rx="1.5" fill="#2a2a2a" />
        <rect x="203" y="113" width="30" height="6" rx="2" fill="#3b3b3b" />

        <g className="forge-particles" />

        {/* Hammer: head face rests on the blade when rotation is 0 */}
        <g className="forge-hammer">
          <rect x="144" y="88" width="104" height="8" rx="4" fill="#2b2b2b" />
          <rect x="226" y="87" width="24" height="10" rx="5" fill="#161616" />
          <rect x="114" y="76" width="32" height="36" rx="3" fill="url(#forge-steel)" />
          <rect x="114" y="108" width="32" height="5" rx="1.5" fill="#bdbdbd" />
          <rect x="114" y="76" width="32" height="4" rx="1.5" fill="#a8a8a8" />
        </g>
      </svg>
    </div>
  )
}
