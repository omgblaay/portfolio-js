import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { sitePath } from '../lib/paths.js'

gsap.registerPlugin(ScrollTrigger)

const W = 480
const H = 400
const CX = W / 2
const CY = H / 2
const N = 720
const SHAPES = ['Logo', 'Circle', 'Square', 'Flower']
const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const angle = (x, y) => Math.atan2(y - CY, x - CX)

function outline(shape) {
  const path = new Path2D()
  if (shape === 'Circle') path.arc(CX, CY, 150, 0, Math.PI * 2)
  else if (shape === 'Square') path.roundRect(CX - 140, CY - 140, 280, 280, 36)
  else {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * Math.PI * 2) / 5
      const x = CX + Math.cos(a) * 104
      const y = CY + 8 + Math.sin(a) * 104
      path.moveTo(x + 60, y)
      path.arc(x, y, 60, 0, Math.PI * 2)
    }
    path.moveTo(CX + 58, CY + 8)
    path.arc(CX, CY + 8, 58, 0, Math.PI * 2)
  }
  return path
}

function homes(shape, logo) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return []

  let inside
  if (shape === 'Logo') {
    const width = 360
    const height = width * (151 / 205)
    ctx.drawImage(logo, (W - width) / 2, (H - height) / 2, width, height)
    const pixels = ctx.getImageData(0, 0, W, H).data
    inside = (x, y) => pixels[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 128
  } else {
    const path = outline(shape)
    inside = (x, y) => ctx.isPointInPath(path, x, y)
  }

  let area = 0
  for (let y = 1; y < H; y += 2) {
    for (let x = 1; x < W; x += 2) if (inside(x, y)) area += 4
  }
  const spacing = Math.sqrt((area / N) * (2 / Math.sqrt(3)))
  const rowHeight = spacing * Math.sqrt(3) / 2
  const points = []
  for (let y = rowHeight / 2, row = 0; y < H; y += rowHeight, row++) {
    for (let x = spacing / 2 + (row % 2) * spacing / 2; x < W; x += spacing) {
      if (inside(x, y)) points.push([x, y])
    }
  }
  if (!points.length) return []
  return Array.from({ length: N }, (_, i) => points[Math.floor(i * points.length / N)])
}

export default function HeroParticles() {
  const canvasRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)
    let dots = []
    let shape = 'Logo'
    let hand = null
    let frame = 0
    let previous = 0
    let disposed = false
    const logo = new Image()
    const motion = gsap.matchMedia()

    const animateLogo = () => {
      motion.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from(canvas, {
          opacity: 0,
          scale: 0.65,
          y: 26,
          duration: 1.35,
          ease: 'elastic.out(1, 0.68)',
          onComplete: () => {
            gsap.to(canvas, {
              scale: 1.035,
              duration: 1.8,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
              transformOrigin: '50% 50%',
            })
            gsap.to(canvas, {
              y: -7,
              duration: 3.2,
              ease: 'sine.inOut',
              repeat: -1,
              yoyo: true,
            })
          },
        })
        gsap.to(scrollRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: '.home-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        })
      })
    }

    const draw = () => {
      ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0)
      ctx.clearRect(0, 0, W, H)
      ctx.fillStyle = getComputedStyle(canvas).color
      const radius = 1.9
      ctx.beginPath()
      for (const dot of dots) {
        const speed = Math.hypot(dot.vx, dot.vy)
        if (speed < 0.3) {
          ctx.moveTo(dot.x + radius, dot.y)
          ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2)
        } else {
          const stretch = Math.min(2.6, 1 + speed * 0.12)
          const rotation = Math.atan2(dot.vy, dot.vx)
          ctx.moveTo(dot.x + Math.cos(rotation) * radius * stretch, dot.y + Math.sin(rotation) * radius * stretch)
          ctx.ellipse(dot.x, dot.y, radius * stretch, radius / Math.sqrt(stretch), rotation, 0, Math.PI * 2)
        }
      }
      ctx.fill()
    }

    const tick = (time) => {
      const dt = previous ? clamp((time - previous) / 16.67, 0, 2.5) : 1
      previous = time
      let busy = !!hand
      for (const dot of dots) {
        if (hand) {
          const dx = dot.x - hand.x
          const dy = dot.y - hand.y
          const distance = Math.hypot(dx, dy)
          if (distance < 80 && distance > 0.01) {
            const force = (1 - distance / 80) ** 2 * 6.6
            dot.vx += dx / distance * force * dt
            dot.vy += dy / distance * force * dt
          }
        }
        dot.vx = (dot.vx + (dot.hx - dot.x) * 0.05 * dt) * 0.84 ** dt
        dot.vy = (dot.vy + (dot.hy - dot.y) * 0.05 * dt) * 0.84 ** dt
        dot.x += dot.vx * dt
        dot.y += dot.vy * dt
        if (Math.abs(dot.hx - dot.x) < 0.05 && Math.abs(dot.hy - dot.y) < 0.05 && Math.abs(dot.vx) < 0.02 && Math.abs(dot.vy) < 0.02) {
          dot.x = dot.hx
          dot.y = dot.hy
          dot.vx = 0
          dot.vy = 0
        } else busy = true
      }
      draw()
      frame = busy ? requestAnimationFrame(tick) : 0
    }

    const run = () => {
      if (reducedMotion) { draw(); return }
      if (!frame) { previous = 0; frame = requestAnimationFrame(tick) }
    }

    const become = (nextShape) => {
      shape = nextShape
      const next = homes(shape, logo)
      if (!dots.length) {
        dots = next.map(([x, y]) => ({ hx: x, hy: y, x, y, vx: 0, vy: 0 }))
      } else {
        const oldOrder = dots.map((dot, i) => [angle(dot.x, dot.y), i]).sort((a, b) => a[0] - b[0])
        const newOrder = next.map(([x, y], i) => [angle(x, y), i]).sort((a, b) => a[0] - b[0])
        oldOrder.forEach(([, dotIndex], i) => {
          const [x, y] = next[newOrder[i][1]]
          const dot = dots[dotIndex]
          dot.hx = x
          dot.hy = y
          if (reducedMotion) { dot.x = x; dot.y = y; dot.vx = 0; dot.vy = 0 }
        })
      }
      draw()
      run()
    }

    const where = (event) => {
      const bounds = canvas.getBoundingClientRect()
      const scale = bounds.width / W
      return { x: (event.clientX - bounds.left) / scale, y: (event.clientY - bounds.top) / scale }
    }
    const move = (event) => {
      if (reducedMotion) return
      hand = where(event)
      const bounds = canvas.getBoundingClientRect()
      const x = (event.clientX - bounds.left) / bounds.width * 2 - 1
      const y = (event.clientY - bounds.top) / bounds.height * 2 - 1
      gsap.to(canvas, {
        rotationY: x * 11,
        rotationX: y * -9,
        duration: 0.65,
        ease: 'power2.out',
        transformPerspective: 620,
        overwrite: 'auto',
      })
      run()
    }
    const leave = () => {
      hand = null
      if (!reducedMotion) gsap.to(canvas, { rotationX: 0, rotationY: 0, duration: 0.9, ease: 'elastic.out(1, 0.75)', overwrite: 'auto' })
      run()
    }
    const nextShape = (point) => {
      if (!reducedMotion && point) {
        for (const dot of dots) {
          const dx = dot.x - point.x
          const dy = dot.y - point.y
          const distance = Math.hypot(dx, dy)
          if (distance > 200 || distance < 0.01) continue
          const force = (1 - distance / 200) * 33.6
          dot.vx += dx / distance * force
          dot.vy += dy / distance * force
        }
      }
      become(SHAPES[(SHAPES.indexOf(shape) + 1) % SHAPES.length])
    }
    const press = (event) => nextShape(where(event))
    const keydown = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        nextShape({ x: CX, y: CY })
      }
    }

    logo.onload = () => {
      if (disposed) return
      become('Logo')
      animateLogo()
    }
    logo.src = sitePath('media/logo.svg')
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('pointerdown', press)
    canvas.addEventListener('keydown', keydown)
    return () => {
      disposed = true
      motion.revert()
      logo.onload = null
      cancelAnimationFrame(frame)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointerdown', press)
      canvas.removeEventListener('keydown', keydown)
    }
  }, [])

  return <div className="hero-particles-position"><div className="hero-particles-scroll" ref={scrollRef}><canvas ref={canvasRef} className="hero-particles" role="button" tabIndex={0} aria-label="Interactive particle logo. Move over it to scatter the dots; press to change its shape." /></div></div>
}
