import { useEffect, useRef } from 'react'

const TILE_COUNT = 320
const makeRanks = (columns, rows) => {
  const count = columns * rows
  let seed = 2027
  const order = Array.from({ length: count }, (_, tile) => {
    seed = (seed * 1664525 + 1013904223) >>> 0
    const random = seed / 4294967296
    const row = Math.floor(tile / columns)
    const fromBottom = (rows - 1 - row) / (rows - 1)
    return { tile, score: fromBottom * .72 + random * .28 }
  }).sort((a, b) => a.score - b.score)
  const ranks = Array(count)
  order.forEach(({ tile }, rank) => { ranks[tile] = (rank + 1) / count })
  return ranks
}
const rankSets = {
  desktop: makeRanks(40, 8),
  tablet: makeRanks(30, 10),
  mobile: makeRanks(12, 7),
}

const clamp = (value) => Math.max(0, Math.min(1, value))

export default function WorkTransition({ from = '#e9e9e9', to = '#101010' }) {
  const sectionRef = useRef(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tiles = [...section.querySelectorAll('.work-transition-tile')]
    // Inside the homepage case drawer the drawer scrolls, not the window.
    const scroller = section.closest('.case-drawer') || window
    let frame = 0
    let lastProgress = -1

    const update = () => {
      frame = 0
      const bounds = section.getBoundingClientRect()
      const viewTop = scroller === window ? 0 : scroller.getBoundingClientRect().top
      const viewHeight = scroller === window ? window.innerHeight : scroller.clientHeight
      const startLine = viewTop + viewHeight * .9
      const endLine = viewTop + viewHeight * .24 - bounds.height
      // A short page (e.g. a case study footer) can run out of scroll before the end line: finish there.
      const scrollTop = scroller === window ? window.scrollY : scroller.scrollTop
      const scrollMax = (scroller === window ? document.documentElement.scrollHeight : scroller.scrollHeight) - viewHeight
      const atEnd = scrollTop >= scrollMax - 2 && bounds.top < viewTop + viewHeight
      const progress = atEnd ? 1 : clamp((startLine - bounds.top) / (startLine - endLine))
      if (Math.abs(progress - lastProgress) < .001) return
      lastProgress = progress
      const tileRanks = window.innerWidth <= 600 ? rankSets.mobile : window.innerWidth <= 900 ? rankSets.tablet : rankSets.desktop
      for (let index = 0; index < tileRanks.length; index++) {
        const tile = tiles[index]
        tile.classList.toggle('is-on', progress >= tileRanks[index])
      }
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const resize = () => { lastProgress = -1; schedule() }
    schedule()
    scroller.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <div className="work-transition" ref={sectionRef} aria-hidden="true" style={{ '--transition-from': from, '--transition-to': to }}><div className="work-transition-grid">{Array.from({ length: TILE_COUNT }, (_, index) => <span className="work-transition-tile" key={index} />)}</div></div>
}
