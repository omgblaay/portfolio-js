import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const homeIntro = [
  '.site-header .header-inner',
  '.hero-topline',
  '.hero-identity',
  '.hero-title-block h1',
  '.hero-note',
]

const caseIntro = [
  '.site-header .header-inner',
  '.case-study-intro',
  '.case-study-hero-image',
]

const homeScroll = [
  '.hero-feature',
  '.hero-bottomline',
  '.section-heading',
  '.about-heading',
  '.work-card',
  '.tool-card',
  '.portrait-wrap',
  '.about-copy',
  '.experience-label',
  '.experience-row',
  '.stack-card',
  '.footer-main > div',
]

const caseScroll = [
  '.case-study-facts',
  '.case-study-heading',
  '.case-study-brief',
  '.case-study-context-grid > div',
  '.case-study-decision',
  '.case-study-flow > div',
  '.case-study-bridge',
  '.case-study-screen',
  '.case-study-build',
  '.case-study-reflection > div',
  '.case-study-next',
  '.footer-main > div',
]

export default function PageMotion({ caseStudy }) {
  useLayoutEffect(() => {
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = (caseStudy ? caseIntro : homeIntro)
        .map((selector) => document.querySelector(selector))
        .filter(Boolean)

      gsap.timeline({ defaults: { ease: 'power2.out' } })
        .from(intro, {
          opacity: 0,
          y: 16,
          duration: 0.72,
          stagger: 0.09,
          clearProps: 'opacity,transform',
        })

      const selectors = caseStudy ? caseScroll : homeScroll
      gsap.utils.toArray(selectors.join(',')).forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 18,
          duration: 0.68,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: element,
            start: 'top 88%',
            once: true,
          },
        })
      })
    })

    return () => media.revert()
  }, [caseStudy])

  return null
}
