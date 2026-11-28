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
  '.case-study-draft-media',
  '.case-study-build',
  '.case-study-reflection > div',
  '.case-study-actions',
  '.case-study-next',
  '.footer-main > div',
]

export default function PageMotion({ caseStudy, rootSelector }) {
  useLayoutEffect(() => {
    const root = rootSelector ? document.querySelector(rootSelector) : document
    if (!root) return undefined
    const media = gsap.matchMedia()
    const scroller = rootSelector ? root : undefined
    const findAll = (selector) => Array.from(root.querySelectorAll(selector))
    const trigger = (element, start = 'top 88%') => ({
      trigger: element,
      scroller,
      start,
      once: true,
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const intro = (caseStudy ? caseIntro : homeIntro)
        .filter((selector) => !(rootSelector && selector === '.case-study-hero-image'))
        .map((selector) => root.querySelector(selector))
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
      findAll(selectors.join(',')).forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 18,
          duration: 0.68,
          ease: 'power3.out',
          clearProps: 'opacity,transform',
          scrollTrigger: trigger(element),
        })
      })

      if (caseStudy && root.querySelector('.letterbox-case')) {
        findAll('.letterbox-section-title, .letterbox-prose, .letterbox-testing').forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: 24,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: trigger(element, 'top 84%'),
          })
        })

        findAll('.letterbox-steps, .letterbox-features').forEach((group) => {
          gsap.from(group.children, {
            opacity: 0,
            y: 22,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: trigger(group, 'top 84%'),
          })
        })

        findAll('.letterbox-image').forEach((figure) => {
          const picture = figure.querySelector('img')
          if (!picture) return
          gsap.from(figure, {
            opacity: 0,
            y: 28,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'opacity,transform',
            scrollTrigger: trigger(figure, 'top 86%'),
          })
          gsap.from(picture, {
            scale: 1.06,
            duration: 1.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: trigger(figure, 'top 86%'),
          })
        })
      }

      if (caseStudy) {
        const flow = root.querySelector('.case-study-flow')
        const flowVisibility = flow
          ? ScrollTrigger.create({
              trigger: flow,
              scroller,
              start: 'top bottom',
              end: 'bottom top',
              onEnter: () => flow.classList.add('is-sweeping'),
              onEnterBack: () => flow.classList.add('is-sweeping'),
              onLeave: () => flow.classList.remove('is-sweeping'),
              onLeaveBack: () => flow.classList.remove('is-sweeping'),
            })
          : null

        const stage = root.querySelector('.loadout-card-feature__stage')
        if (stage) {
          const cards = findAll('.loadout-card-feature__wall > .loadout-preview-card')
          const drift = gsap.to(cards, {
            y: (index) => index % 2 === 0 ? 30 : -30,
            duration: 4.2,
            stagger: { each: 0.12, from: 'center' },
            ease: 'sine.inOut',
            repeat: -1,
            yoyo: true,
            paused: true,
          })
          const settle = gsap.delayedCall(0.18, () => {
            gsap.to(drift, { timeScale: 1, duration: 0.8, ease: 'power2.out', overwrite: true })
          }).pause()
          const visibility = ScrollTrigger.create({
            trigger: stage,
            scroller,
            start: 'top bottom',
            end: 'bottom top',
            onEnter: () => { if (!document.hidden) drift.play() },
            onEnterBack: () => { if (!document.hidden) drift.play() },
            onLeave: () => drift.pause(),
            onLeaveBack: () => drift.pause(),
            onUpdate: (self) => {
              const velocity = Math.abs(self.getVelocity())
              if (!self.isActive || velocity < 40) return
              gsap.to(drift, {
                timeScale: 1 + Math.min(velocity / 500, 2.5),
                duration: 0.16,
                ease: 'power2.out',
                overwrite: true,
              })
              settle.restart(true)
            },
          })
          const syncVisibility = () => {
            if (document.hidden || !visibility.isActive) drift.pause()
            else drift.play()
          }
          document.addEventListener('visibilitychange', syncVisibility)
          syncVisibility()
          ScrollTrigger.refresh()
          return () => {
            flowVisibility?.kill()
            flow?.classList.remove('is-sweeping')
            document.removeEventListener('visibilitychange', syncVisibility)
            visibility.kill()
            settle.kill()
            gsap.killTweensOf(drift)
            drift.kill()
          }
        }
        if (flowVisibility) {
          ScrollTrigger.refresh()
          return () => {
            flowVisibility.kill()
            flow.classList.remove('is-sweeping')
          }
        }
      }
      ScrollTrigger.refresh()
    })

    return () => media.revert()
  }, [caseStudy, rootSelector])

  return null
}
