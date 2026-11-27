import { useEffect, useRef, useState } from 'react'

export default function CaseStudyTitleBar({ title, titleRef }) {
  const [visible, setVisible] = useState(false)
  const sentinelRef = useRef(null)

  useEffect(() => {
    const sentinel = sentinelRef.current
    const heading = sentinel?.previousElementSibling
    if (!sentinel || !heading) return undefined
    const drawer = sentinel.closest('.case-drawer')
    const sync = () => {
      const stuck = sentinel.dataset.stuck === 'true'
      heading.classList.toggle('is-stuck', stuck)
      if (!drawer) return
      if (!stuck) {
        heading.style.removeProperty('top')
        heading.style.removeProperty('left')
        return
      }
      const bounds = drawer.getBoundingClientRect()
      const mobile = window.innerWidth <= 760
      heading.style.top = `${bounds.top}px`
      heading.style.left = `${bounds.left + Math.max(mobile ? 18 : 48, (bounds.width - 1440) / 2)}px`
    }
    const observer = new IntersectionObserver(([entry]) => {
      sentinel.dataset.stuck = String(!entry.isIntersecting)
      setVisible(!entry.isIntersecting)
      sync()
    }, { root: drawer || null, rootMargin: '-1px 0px 0px 0px', threshold: 0 })
    observer.observe(sentinel)
    sync()
    window.addEventListener('resize', sync)
    drawer?.addEventListener('animationend', sync)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', sync)
      drawer?.removeEventListener('animationend', sync)
      heading.classList.remove('is-stuck')
      heading.style.removeProperty('top')
      heading.style.removeProperty('left')
    }
  }, [])

  return <span ref={sentinelRef} className="case-study-title-sentinel" aria-hidden="true" data-title={title} data-stuck={visible ? 'true' : 'false'} />
}
