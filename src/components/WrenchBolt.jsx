import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { loopRandomly, playOnView, random, spawnDot } from '../lib/sceneMotion.js'

// "How I build" title: a wrench tightens a nut with ratchet strokes (nut turns with the pull, the wrench
// swings back alone). The last pull meets resistance, clicks tight, then the wrench lifts off and floats.
const NUT = { x: 96, y: 80 }
const ORIGIN = `${NUT.x} ${NUT.y}`
const START = -30 // handle up-right
const PULL = 55 // degrees per full stroke
const BOX = { x: 222, y: NUT.y } // the spanner's ring end, away from the nut
const PARTICLE_COLORS = ['#ffb347', '#ffd27a', '#2b2b2b', '#6a6a6a']

// offset 0: corners left/right, flat sides top/bottom (what the open jaw grips).
const hexagon = (cx, cy, r, offset = 0) => Array.from({ length: 6 }, (_, i) => {
  const angle = (Math.PI / 3) * i + offset
  return `${(cx + r * Math.cos(angle)).toFixed(2)},${(cy + r * Math.sin(angle)).toFixed(2)}`
}).join(' ')

export default function WrenchBolt() {
  const rootRef = useRef(null)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const wrench = root.querySelector('.wrench-tool')
    const nut = root.querySelector('.wrench-nut')
    const clicks = root.querySelectorAll('.wrench-click')
    const glint = root.querySelector('.wrench-glint')
    const particles = root.querySelector('.wrench-particles')

    return playOnView(root, {
      reduced: () => {
        gsap.set(wrench, { rotation: -6, svgOrigin: ORIGIN })
      },
      build: (state) => {
        let twinkles = null

        const flash = () => gsap.timeline()
          .fromTo(glint, { opacity: 0, scale: .2 }, { opacity: 1, scale: 1.1, rotation: 45, transformOrigin: 'center', duration: .22, ease: 'back.out(3)' })
          .to(glint, { opacity: 0, scale: .4, rotation: 90, duration: .4, ease: 'power2.in' })

        // Small burst of grit and sparks from the nut edge when it seats.
        const burst = () => {
          for (let i = 0; i < 12; i++) {
            const angle = random(0, Math.PI * 2)
            const dot = spawnDot(particles, NUT.x + Math.cos(angle) * 22, NUT.y + Math.sin(angle) * 22, random(.8, 1.8), random(PARTICLE_COLORS))
            const distance = random(14, 34)
            gsap.timeline({ onComplete: () => dot.remove() })
              .to(dot, { x: Math.cos(angle) * distance, y: Math.sin(angle) * distance + random(4, 12), duration: random(.45, .75), ease: 'power2.out' }, 0)
              .to(dot, { opacity: 0, duration: .35, ease: 'power1.in' }, .3)
          }
        }

        gsap.set(wrench, { rotation: START, svgOrigin: ORIGIN })
        gsap.set(nut, { rotation: 0, svgOrigin: ORIGIN })
        gsap.set(clicks, { opacity: 0, scale: .6, transformOrigin: ORIGIN })
        gsap.set(glint, { opacity: 0 })

        // A full stroke: wrench and nut turn together, then the wrench ratchets back alone.
        const stroke = (tl) => tl
          .to([wrench, nut], { rotation: `+=${PULL}`, duration: .55, ease: 'power2.inOut' })
          .to(wrench, { rotation: `-=${PULL}`, duration: .32, ease: 'power1.inOut' }, '+=.06')
          .to(wrench, { x: .8, duration: .04, yoyo: true, repeat: 3 }, '<.08') // ratchet teeth chatter

        const timeline = gsap.timeline({ paused: true })
        stroke(timeline)
        stroke(timeline)
        // Final pull: it slows against the plate, then seats with a click.
        timeline
          .to([wrench, nut], { rotation: '+=14', duration: .5, ease: 'power3.out' })
          .to(wrench, { rotation: '+=4', duration: .18, ease: 'power1.inOut', yoyo: true, repeat: 1 })
          .add(() => { burst(); flash() })
          .to(root, { x: 1.5, duration: .04, yoyo: true, repeat: 3 }, '<')
          .to(clicks, { opacity: 1, scale: 1, duration: .14, stagger: .03, ease: 'back.out(3)' }, '<')
          .to(clicks, { opacity: 0, scale: 1.25, duration: .45, ease: 'power1.in' }, '>.15')
          // Done: lift off the nut a little and hover.
          .to(wrench, { rotation: -14, y: -8, duration: .8, ease: 'power2.out' }, '<')
          // Endless hover lives inside the intro timeline, so killing the timeline (replay, unmount) stops it.
          .add(() => { twinkles = loopRandomly(() => { if (state.visible) flash() }, 2.2, 4) })
          .to(wrench, { y: -13, rotation: -10, duration: 2.1, ease: 'sine.inOut', yoyo: true, repeat: -1 })

        return { timeline, cleanup: () => { twinkles?.kill(); particles.replaceChildren() } }
      },
    })
  }, [])

  return (
    <div className="title-scene wrench-scene" ref={rootRef} aria-hidden="true">
      <svg viewBox="0 0 280 150" role="presentation">
        <defs>
          <linearGradient id="wrench-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f4f4f4" />
            <stop offset=".55" stopColor="#a9a9a9" />
            <stop offset="1" stopColor="#6d6d6d" />
          </linearGradient>
          <linearGradient id="wrench-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4a4a4a" />
            <stop offset="1" stopColor="#1f1f1f" />
          </linearGradient>
          {/* Cut-outs in the spanner: the open jaw's slot and the box end's hex hole */}
          <mask id="wrench-cutouts" maskUnits="userSpaceOnUse" x="-60" y="-60" width="400" height="270">
            <rect x="-60" y="-60" width="400" height="270" fill="#fff" />
            <rect x={NUT.x - 48} y={NUT.y - 17.6} width="68" height="35.2" rx="5" fill="#000" />
            <polygon points={hexagon(BOX.x, BOX.y, 7.5, Math.PI / 6)} fill="#000" />
          </mask>
        </defs>

        {/* Plate with corner screws */}
        <rect x="24" y="36" width="232" height="90" rx="10" fill="#cbcbcb" stroke="#b3b3b3" />
        {[[42, 54], [238, 54], [42, 108], [238, 108]].map(([x, y]) => <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="5" fill="#a7a7a7" />
          <path d={`M${x - 3} ${y} H${x + 3}`} stroke="#7d7d7d" strokeWidth="1.4" strokeLinecap="round" />
        </g>)}

        {/* Washer + nut (the nut turns) */}
        <circle cx={NUT.x} cy={NUT.y} r="27" fill="#b9b9b9" stroke="#a2a2a2" />
        <g className="wrench-nut">
          <polygon points={hexagon(NUT.x, NUT.y, 20)} fill="url(#wrench-steel)" stroke="#6a6a6a" strokeWidth="1" />
          <circle cx={NUT.x} cy={NUT.y} r="9" fill="#8d8d8d" stroke="#6f6f6f" />
          <path d={`M${NUT.x - 5} ${NUT.y - 4} L${NUT.x + 5} ${NUT.y + 4}`} stroke="#bdbdbd" strokeWidth="1.2" />
        </g>

        {/* Click lines around the nut, shown when it seats */}
        {[-120, -60, 0].map((deg) => {
          const a = deg * Math.PI / 180
          return <path key={deg} className="wrench-click" d={`M${NUT.x + Math.cos(a) * 34} ${NUT.y + Math.sin(a) * 34} L${NUT.x + Math.cos(a) * 44} ${NUT.y + Math.sin(a) * 44}`} stroke="#ffb347" strokeWidth="2.4" strokeLinecap="round" />
        })}

        {/* Combination spanner: open jaw clamps the nut's flats, tapered handle, ring end at the far side */}
        <g className="wrench-tool">
          <g mask="url(#wrench-cutouts)">
            <circle cx={NUT.x} cy={NUT.y} r="31" fill="url(#wrench-body)" />
            <path d={`M${NUT.x + 24} ${NUT.y - 12} Q${NUT.x + 40} ${NUT.y - 7} ${NUT.x + 62} ${NUT.y - 6} H${BOX.x - 24} Q${BOX.x - 14} ${BOX.y - 7} ${BOX.x - 8} ${BOX.y - 10} V${BOX.y + 10} Q${BOX.x - 14} ${BOX.y + 7} ${BOX.x - 24} ${BOX.y + 6} H${NUT.x + 62} Q${NUT.x + 40} ${NUT.y + 7} ${NUT.x + 24} ${NUT.y + 12} Z`} fill="url(#wrench-body)" />
            <circle cx={BOX.x} cy={BOX.y} r="14" fill="url(#wrench-body)" />
          </g>
          {/* Fluted groove down the handle */}
          <rect x={NUT.x + 54} y={NUT.y - 2.2} width={BOX.x - NUT.x - 82} height="4.4" rx="2.2" fill="#5a5a5a" />
        </g>

        <path className="wrench-glint" d={`M${NUT.x + 12} ${NUT.y - 22} l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z`} fill="#fff" />
        <g className="wrench-particles" />
      </svg>
    </div>
  )
}
