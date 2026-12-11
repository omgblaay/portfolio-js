import { useEffect, useRef } from 'react'
import Footer from './Footer.jsx'
import WorkTransition from './WorkTransition.jsx'

// Height of the sticky title bar and its fade (see `.case-study:has(... .is-stuck)::before`).
const TITLE_BAR_HEIGHT = 112

// Case pages end the same way the homepage does: squares flip from the dark page to a light footer.
// Once the squares (by then mostly light) slide under the sticky title bar, the bar switches to its light variant.
export default function CaseFooter() {
  const markerRef = useRef(null)

  useEffect(() => {
    const marker = markerRef.current
    const page = marker?.closest('.case-study')
    if (!marker || !page) return undefined
    const scroller = marker.closest('.case-drawer') || window
    let frame = 0
    const update = () => {
      frame = 0
      const viewTop = scroller === window ? 0 : scroller.getBoundingClientRect().top
      page.classList.toggle('is-over-light-footer', marker.getBoundingClientRect().top <= viewTop + TITLE_BAR_HEIGHT / 2)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    scroller.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      scroller.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      page.classList.remove('is-over-light-footer')
    }
  }, [])

  return <>
    <span ref={markerRef} className="case-footer-marker" aria-hidden="true" />
    <WorkTransition from="#101010" to="#f2f2f2" untilPageEnd />
    <Footer dark={false} />
  </>
}
