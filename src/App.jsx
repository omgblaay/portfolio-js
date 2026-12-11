import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { LuX } from 'react-icons/lu'
import Home from './pages/Home.jsx'
import LoadoutizeCase from './pages/LoadoutizeCase.jsx'
import LetterboxCase from './pages/LetterboxCase.jsx'
import MeOrHRCase from './pages/MeOrHRCase.jsx'
import ProjectCase from './pages/ProjectCase.jsx'
import PageMotion from './components/PageMotion.jsx'
import BottomProgressiveBlur from './components/BottomProgressiveBlur.jsx'
import { getCaseStudySlug, isCaseStudyPath } from './lib/paths.js'
import { projects } from './data/portfolio.js'

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const portfolioTitle = 'Krystian Błaszczyk — Design & Development'
const setMeta = (key, value, property = 'name') => {
  let element = document.head.querySelector(`meta[${property}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(property, key)
    document.head.append(element)
  }
  element.setAttribute('content', value)
}
const updateCaseMetadata = (slug) => {
  const project = projects.find((item) => item.slug === slug)
  if (!project) return
  const detailType = ['loadoutize', 'letterbox', 'meorhr'].includes(slug) ? 'case study' : 'project summary'
  const title = `${project.name} ${detailType} — Krystian Błaszczyk`
  const url = `${window.location.origin}${window.location.pathname}`
  const image = new URL(project.image, window.location.origin).href
  document.title = title
  setMeta('description', project.description)
  setMeta('og:type', 'article', 'property')
  setMeta('og:title', title, 'property')
  setMeta('og:description', project.description, 'property')
  setMeta('og:url', url, 'property')
  setMeta('og:image', image, 'property')
  setMeta('twitter:card', 'summary_large_image')
  setMeta('twitter:title', title)
  setMeta('twitter:description', project.description)
  setMeta('twitter:image', image)
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.append(canonical)
  }
  canonical.href = url
}
const resetCaseMetadata = () => {
  document.title = portfolioTitle
  const image = new URL(`${import.meta.env.BASE_URL}meta-image.png`, window.location.origin).href
  setMeta('description', 'Krystian Blaszczyk is a UI/UX designer and developer building thoughtful digital products, design systems, and Webflow experiences')
  setMeta('og:type', 'website', 'property')
  setMeta('og:title', portfolioTitle, 'property')
  setMeta('og:description', 'UI/UX design and development for thoughtful digital products, systems, and web experiences', 'property')
  setMeta('og:url', window.location.origin, 'property')
  setMeta('og:image', image, 'property')
  setMeta('twitter:card', 'summary_large_image')
  setMeta('twitter:title', portfolioTitle)
  setMeta('twitter:description', 'UI/UX design and development for thoughtful digital products, systems, and web experiences')
  setMeta('twitter:image', image)
  document.head.querySelector('link[rel="canonical"]')?.remove()
}
const CasePage = ({ slug }) => slug === 'loadoutize' ? <LoadoutizeCase /> : slug === 'letterbox' ? <LetterboxCase /> : slug === 'meorhr' ? <MeOrHRCase /> : <ProjectCase slug={slug} />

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
      if (slug) updateCaseMetadata(slug)
      else resetCaseMetadata()
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [directCase])

  useEffect(() => {
    if (directCase && activeSlug) updateCaseMetadata(activeSlug)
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
    const finishTransform = `translate3d(${to.left - from.left}px, ${to.top - from.top}px, 0)`
    const animation = clone.animate([
      { transform: 'translate3d(0, 0, 0)', width: `${from.width}px`, height: `${from.height}px`, borderRadius: fromRadius },
      { transform: finishTransform, width: `${to.width}px`, height: `${to.height}px`, borderRadius: toRadius },
    ], { duration: 500, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' })
    animation.finished.then(() => {
      if (cancelled) return
      clone.style.transform = finishTransform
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
    }, reduceMotion() ? 0 : 360)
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
    updateCaseMetadata(slug)
    setActiveSlug(slug)
    setDrawerStage('preparing')
  }

  if (directCase) return <><CasePage slug={activeSlug} /><PageMotion caseStudy /><BottomProgressiveBlur /></>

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
    <BottomProgressiveBlur />
  </>
}
