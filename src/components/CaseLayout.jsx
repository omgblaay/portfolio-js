import { useEffect, useRef, useState } from 'react'
import Button from './Button.jsx'
import { sitePath } from '../lib/paths.js'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Where in the viewport a section counts as "being read": 35% from the top.
const ANCHOR_RATIO = 0.35

/**
 * Picks the section the reader is in.
 * @param {{ id: string, top: number, bottom: number }[]} sections  in page order, positions relative to the viewport
 * @param {number} anchorY  the reading line, in px from the top of the viewport
 * @param {boolean} atEnd   true when the page cannot scroll any further
 * @returns {string} the id of the active section
 */
function getActiveSectionId(sections, anchorY, atEnd) {
  if (!sections.length) return undefined
  // The last section is often too short to reach the reading line, so the end of the page selects it.
  if (atEnd) return sections[sections.length - 1].id
  // Keep the last section that has started above the reading line. Content between sections
  // (e.g. the technology block) keeps the previous section active; above the first one, the first stays active.
  let activeId = sections[0].id
  for (const section of sections) {
    if (section.top <= anchorY) activeId = section.id
    else break
  }
  return activeId
}

/**
 * Shared case study body: a sticky, labelled section index beside the content.
 * Works both as a standalone page (window scrolls) and inside the homepage drawer (the drawer scrolls).
 */
export default function CaseLayout({ sections, children }) {
  const [active, setActive] = useState(sections[0]?.[1])
  const rootRef = useRef(null)
  const navRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return undefined
    const scroller = root.closest('.case-drawer') || window
    let frame = 0

    const update = () => {
      frame = 0
      const viewport = scroller === window ? window.innerHeight : scroller.clientHeight
      const offset = scroller === window ? 0 : scroller.getBoundingClientRect().top
      const anchorY = offset + viewport * ANCHOR_RATIO
      const positions = sections
        .map(([, id]) => document.getElementById(id))
        .filter(Boolean)
        .map((element) => {
          const { top, bottom } = element.getBoundingClientRect()
          return { id: element.id, top, bottom }
        })
      const scrollTop = scroller === window ? window.scrollY : scroller.scrollTop
      const scrollMax = (scroller === window ? document.documentElement.scrollHeight : scroller.scrollHeight) - viewport
      const atEnd = scrollTop >= scrollMax - 2
      const id = getActiveSectionId(positions, anchorY, atEnd)
      if (id) setActive(id)

      // Reading progress through the case body, drawn as the rail's fill.
      const body = root.getBoundingClientRect()
      const progress = atEnd ? 1 : Math.min(1, Math.max(0, (anchorY - body.top) / body.height))
      root.style.setProperty('--case-progress', progress.toFixed(4))
    }

    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    scroller.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [sections])

  // On the mobile strip, keep the active link visible.
  useEffect(() => {
    const nav = navRef.current
    const link = nav?.querySelector('.is-active')
    if (!nav || !link || nav.scrollWidth <= nav.clientWidth) return
    nav.scrollTo({ left: link.offsetLeft - nav.clientWidth / 2 + link.offsetWidth / 2, behavior: reduceMotion() ? 'auto' : 'smooth' })
  }, [active])

  // Scroll without touching the URL: the homepage drawer relies on history entries.
  const goTo = (event, id) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' })
  }

  return <div className="case-layout" ref={rootRef}>
    <aside className="case-layout-rail">
      <nav className="case-nav" ref={navRef} aria-label="Case study sections">
        <p className="case-nav-title" aria-hidden="true">On this page</p>
        <ol>
          {sections.map(([label, id], index) => <li key={id}>
            <a
              href={`#${id}`}
              className={`case-nav-link${active === id ? ' is-active' : ''}`}
              aria-current={active === id ? 'location' : undefined}
              onClick={(event) => goTo(event, id)}
            >
              <span className="case-nav-number">{String(index + 1).padStart(2, '0')}</span>
              <span className="case-nav-label">{label}</span>
            </a>
          </li>)}
        </ol>
      </nav>
    </aside>
    <div className="case-layout-body">
      {children}
      <div className="case-study-next">
        <p>Continue exploring</p>
        <Button href={`${sitePath()}#selected-work`}>Back to selected work</Button>
      </div>
    </div>
  </div>
}
