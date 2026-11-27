import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LuX } from 'react-icons/lu'
import Home from './pages/Home.jsx'
import LoadoutizeCase from './pages/LoadoutizeCase.jsx'
import LetterboxCase from './pages/LetterboxCase.jsx'
import ProjectCase from './pages/ProjectCase.jsx'
import PageMotion from './components/PageMotion.jsx'
import { getCaseStudySlug, isCaseStudyPath } from './lib/paths.js'
import { projects } from './data/portfolio.js'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const caseTitle = (slug) => `${projects.find((project) => project.slug === slug)?.name || 'Project'} — Case Study`
const CasePage = ({ slug }) => slug === 'loadoutize' ? <LoadoutizeCase /> : slug === 'letterbox' ? <LetterboxCase /> : <ProjectCase slug={slug} />

export default function App() {
  const directCase = useRef(Boolean(getCaseStudySlug(window.location.pathname))).current
  const [activeSlug, setActiveSlug] = useState(() => getCaseStudySlug(window.location.pathname))
  const [drawerStage, setDrawerStage] = useState(null)
  const sourceRef = useRef(null)
  const cloneRef = useRef(null)
  const flightRef = useRef(null)
  const closeRef = useRef(null)

  const removeClone = () => {
    cloneRef.current?.remove()
    cloneRef.current = null
    flightRef.current = null
    sourceRef.current?.classList.remove('is-project-transition-source')
  }

  const closeDrawer = () => {
    if (isCaseStudyPath(window.location.pathname)) window.history.back()
    else setDrawerStage(null)
  }

  useEffect(() => {
    if (directCase) return undefined
    const onPopState = () => {
      removeClone()
      const slug = getCaseStudySlug(window.location.pathname)
      if (slug) setActiveSlug(slug)
      setDrawerStage((current) => slug ? 'open' : current ? 'closing' : null)
      document.title = slug ? caseTitle(slug) : 'Krystian Błaszczyk — Portfolio'
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [directCase])

  useEffect(() => {
    if (directCase && activeSlug) document.title = caseTitle(activeSlug)
  }, [activeSlug, directCase])

  useEffect(() => {
    if (!drawerStage) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeDrawer()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [drawerStage])

  useLayoutEffect(() => {
    if (drawerStage !== 'preparing') return undefined
    const source = sourceRef.current
    const target = document.querySelector('.case-drawer .case-study-hero-image')

    if (reduceMotion() || !source || !target) {
      removeClone()
      setDrawerStage('open')
      requestAnimationFrame(() => closeRef.current?.focus({ preventScroll: true }))
      return undefined
    }

    const from = source.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    const fromRadius = getComputedStyle(source).borderRadius
    const toRadius = getComputedStyle(target).borderRadius
    const clone = document.createElement('div')
    clone.className = 'case-image-flight'
    clone.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;border-radius:${fromRadius}`
    const image = source.querySelector('img')?.cloneNode(true)
    if (image) clone.append(image)
    document.body.append(clone)
    cloneRef.current = clone
    flightRef.current = { from, to, fromRadius, toRadius }
    source.classList.add('is-project-transition-source')
    setDrawerStage('entering')
    return undefined
  }, [drawerStage])

  useLayoutEffect(() => {
    if (drawerStage !== 'entering' || !cloneRef.current || !flightRef.current) return undefined
    let cancelled = false
    const clone = cloneRef.current
    const { from, to, fromRadius, toRadius } = flightRef.current
    const animation = clone.animate([
      { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`, borderRadius: fromRadius },
      { left: `${to.left}px`, top: `${to.top}px`, width: `${to.width}px`, height: `${to.height}px`, borderRadius: toRadius },
    ], { duration: 540, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' })
    animation.finished.then(() => {
      if (cancelled) return
      clone.style.left = `${to.left}px`
      clone.style.top = `${to.top}px`
      clone.style.width = `${to.width}px`
      clone.style.height = `${to.height}px`
      clone.style.borderRadius = toRadius
      setDrawerStage('open')
      closeRef.current?.focus({ preventScroll: true })
      requestAnimationFrame(removeClone)
    }).catch(() => {})

    return () => {
      cancelled = true
      animation.cancel()
    }
  }, [drawerStage])

  useEffect(() => {
    if (drawerStage !== 'closing') return undefined
    const timer = window.setTimeout(() => {
      setDrawerStage(null)
      setActiveSlug(null)
      sourceRef.current?.closest('a')?.focus({ preventScroll: true })
    }, reduceMotion() ? 0 : 380)
    return () => window.clearTimeout(timer)
  }, [drawerStage])

  const onHomeClick = (event) => {
    const link = event.target.closest('a[href]')
    if (!link || !isCaseStudyPath(new URL(link.href).pathname) || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    sourceRef.current = link.querySelector('.hero-feature-image, .work-image')
    const slug = getCaseStudySlug(new URL(link.href).pathname)
    window.history.pushState({ caseDrawer: true }, '', link.href)
    document.title = caseTitle(slug)
    setActiveSlug(slug)
    setDrawerStage('preparing')
  }

  if (directCase) return <><CasePage slug={activeSlug} /><PageMotion caseStudy /><div className="bottom-progressive-blur" aria-hidden="true"><span /><span /><span /><span /></div></>

  return <>
    <div className="portfolio-home" onClickCapture={onHomeClick} inert={Boolean(drawerStage)}>
      <Home />
    </div>
    <PageMotion caseStudy={false} />
    {drawerStage && <div className={`case-drawer is-${drawerStage}`} role="dialog" aria-modal="true" aria-label={`${projects.find((project) => project.slug === activeSlug)?.name || 'Project'} case study`}>
      <button ref={closeRef} type="button" className="case-drawer-close" onClick={closeDrawer} aria-label="Close case study">
        <LuX aria-hidden="true" /> <span>Close</span>
      </button>
      <CasePage slug={activeSlug} />
      {drawerStage === 'open' && <PageMotion key={activeSlug} caseStudy rootSelector=".case-drawer" />}
    </div>}
    <div className="bottom-progressive-blur" aria-hidden="true"><span /><span /><span /><span /></div>
  </>
}
