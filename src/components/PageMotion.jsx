import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const easeOut = 'power3.out'

export default function PageMotion({ caseStudy, rootSelector }) {
  useLayoutEffect(() => {
    const root = rootSelector ? document.querySelector(rootSelector) : document
    if (!root) return undefined

    const media = gsap.matchMedia()
    const scroller = rootSelector ? root : undefined
    const findAll = (selector) => Array.from(root.querySelectorAll(selector))
    const onceInView = (element, start = 'top 86%') => ({
      trigger: element,
      scroller,
      start,
      once: true,
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (caseStudy) {
        const intro = root.querySelector('.case-study-intro')
        if (intro) {
          gsap.from(intro, {
            autoAlpha: 0,
            y: 12,
            duration: 0.48,
            ease: easeOut,
            clearProps: 'opacity,visibility,transform',
          })
        }
        // The drawer already carries its hero image from the project card.
        const heroImage = !rootSelector && root.querySelector('.case-study-hero-image')
        if (heroImage) {
          gsap.from(heroImage, {
            clipPath: 'inset(0 0 100% 0 round 24px)',
            duration: 0.55,
            delay: 0.08,
            ease: easeOut,
            clearProps: 'clipPath',
          })
        }
      } else {
        const intro = [
          root.querySelector('.hero-identity'),
          root.querySelector('.hero-title-block h1'),
          root.querySelector('.hero-note'),
        ].filter(Boolean)
        gsap.from(intro, {
          autoAlpha: 0,
          y: 10,
          duration: 0.55,
          ease: easeOut,
          stagger: 0.08,
          clearProps: 'opacity,visibility,transform',
        })
      }

      // Case content: fade in, rise slightly and sharpen from a blur, staggered within each group
      // that enters together. Images are left out: they keep their own wipe reveal below.
      const revealTargets = caseStudy ? findAll([
        '.case-study-facts > div',
        '.case-layout-body :is(.case-study-heading, .letterbox-section-title) > *',
        '.case-layout-body :is(.letterbox-prose, .case-study-brief, .case-study-draft-copy, .case-study-build) > *',
        '.case-layout-body :is(.case-study-reflection, .letterbox-testing) > *',
        '.case-layout-body :is(.case-study-decisions, .letterbox-features, .letterbox-steps, .case-study-context-grid, .case-study-flow) > *',
        '.case-layout-body :is(.case-study-bridge, .case-study-compare-table, .case-study-screen-copy, .case-study-actions, .case-study-next)',
        '.case-layout-body :is(.letterbox-image, .case-study-media) figcaption',
      ].join(', ')) : []
      let revealBatch = []
      if (revealTargets.length) {
        gsap.set(revealTargets, { autoAlpha: 0, y: 24, filter: 'blur(8px)' })
        revealBatch = ScrollTrigger.batch(revealTargets, {
          scroller,
          start: 'top 90%',
          once: true,
          onEnter: (batch) => gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.7,
            ease: easeOut,
            stagger: 0.08,
            overwrite: true,
            clearProps: 'opacity,visibility,transform,filter',
          }),
        })
      }

      const images = caseStudy
        ? findAll('.case-study-screen img, .letterbox-image img')
        : findAll('.work-card .work-image, .hero-feature-image')
      images.forEach((image) => {
        gsap.from(image, {
          clipPath: 'inset(0 0 0 100%)',
          duration: 0.58,
          ease: easeOut,
          clearProps: 'clipPath',
          scrollTrigger: onceInView(image),
        })
      })

      const flow = caseStudy && root.querySelector('.case-study-flow')
      let flowTrigger = null
      const syncFlow = () => {
        if (flowTrigger?.isActive && !document.hidden) flow.classList.add('is-sweeping')
        else flow?.classList.remove('is-sweeping')
      }
      flowTrigger = flow ? ScrollTrigger.create({
        trigger: flow,
        scroller,
        start: 'top bottom',
        end: 'bottom top',
        onEnter: syncFlow,
        onEnterBack: syncFlow,
        onLeave: syncFlow,
        onLeaveBack: syncFlow,
      }) : null
      if (flow) {
        document.addEventListener('visibilitychange', syncFlow)
        syncFlow()
      }

      const stage = caseStudy && root.querySelector('.loadout-card-feature__stage')
      const columns = stage ? Array.from(stage.querySelectorAll('.loadout-card-feature__column')) : []
      let cleanupCards = () => {}
      if (columns.length === 4) {
        const rowPitch = (column) => column.children[1]?.offsetTop - column.children[0]?.offsetTop || 397
        const drift = gsap.timeline({ paused: true, repeat: -1 })
        columns.forEach((column, index) => {
          drift.fromTo(column, { y: 0 }, {
            y: () => (index % 2 === 0 ? -1 : 1) * rowPitch(column),
            duration: 14,
            ease: 'none',
          }, 0)
        })
        const settle = gsap.delayedCall(0.12, () => {
          gsap.to(drift, { timeScale: 1, duration: 1.1, ease: 'power2.out', overwrite: true })
        }).pause()
        const pauseDrift = () => {
          settle.pause()
          gsap.killTweensOf(drift)
          drift.timeScale(1).pause()
        }
        const visibility = ScrollTrigger.create({
          trigger: stage,
          scroller,
          start: 'top bottom',
          end: 'bottom top',
          onEnter: () => { if (!document.hidden) drift.play() },
          onEnterBack: () => { if (!document.hidden) drift.play() },
          onLeave: pauseDrift,
          onLeaveBack: pauseDrift,
          onUpdate: (self) => {
            const velocity = Math.abs(self.getVelocity())
            if (!self.isActive || document.hidden || velocity < 100) return
            gsap.to(drift, {
              timeScale: Math.min(4, 1 + velocity / 400),
              duration: 0.12,
              ease: 'power2.out',
              overwrite: true,
            })
            settle.restart(true)
          },
        })
        const syncVisibility = () => {
          if (document.hidden || !visibility.isActive) pauseDrift()
          else drift.play()
        }
        const syncRowPitch = () => {
          const progress = drift.progress()
          drift.invalidate().progress(progress)
        }
        document.addEventListener('visibilitychange', syncVisibility)
        window.addEventListener('resize', syncRowPitch)
        syncVisibility()
        cleanupCards = () => {
          document.removeEventListener('visibilitychange', syncVisibility)
          window.removeEventListener('resize', syncRowPitch)
          visibility.kill()
          settle.kill()
          gsap.killTweensOf(drift)
          drift.kill()
          gsap.set(columns, { clearProps: 'transform' })
        }
      }

      ScrollTrigger.refresh()
      return () => {
        revealBatch.forEach((trigger) => trigger.kill())
        flowTrigger?.kill()
        flow?.classList.remove('is-sweeping')
        if (flow) document.removeEventListener('visibilitychange', syncFlow)
        cleanupCards()
      }
    })

    return () => media.revert()
  }, [caseStudy, rootSelector])

  return null
}
