'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

declare global {
  interface Window {
    __motion?: boolean
  }
}

/** Marks elements as they scroll into view; CSS does the drawing. */
const watchReveals = () => {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  )
  document.querySelectorAll('[data-reveal], .msg').forEach((element) => observer.observe(element))
  return () => observer.disconnect()
}

/** Home only: the II in the name grows into the two lifelines while the hero is pinned. */
const openTheLine = (html: HTMLElement) => {
  const hero = document.querySelector<HTMLElement>('.hero')
  const stage = document.querySelector<HTMLElement>('.hero__stage')
  const bars = [...document.querySelectorAll<HTMLElement>('.ii__bar')]
  const rails = [...document.querySelectorAll<HTMLElement>('.rail')]
  if (!hero || !stage || bars.length < 2 || rails.length < 2) {
    html.classList.add('open')
    return
  }

  const start = (index: number) => {
    const bar = bars[index]
    const rail = rails[index]
    if (!bar || !rail) return { x: 0, y: 0, scaleX: 1, scaleY: 1 }
    // Layout offsets, not client rects: the intro is still moving the name when this first runs.
    let left = 0
    let top = 0
    for (let node: HTMLElement | null = bar; node && node !== stage; node = node.offsetParent as HTMLElement | null) {
      left += node.offsetLeft
      top += node.offsetTop
    }
    const stickyTop = parseFloat(getComputedStyle(stage).top) || 0
    return {
      x: stage.offsetLeft + left - rail.offsetLeft,
      y: stickyTop + top,
      scaleX: bar.offsetWidth / rail.offsetWidth,
      scaleY: bar.offsetHeight / rail.offsetHeight,
    }
  }

  html.classList.add('rest')
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: hero,
      start: 0,
      end: () => hero.offsetHeight - stage.offsetHeight,
      scrub: 0.5,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        html.classList.toggle('open', self.progress > 0.98)
        // At rest the name shows its own crisp bars; the lifelines take over once the scroll starts.
        html.classList.toggle('rest', self.progress < 0.002)
      },
    },
  })

  rails.forEach((rail, index) => {
    timeline
      .fromTo(
        rail,
        {
          x: () => start(index).x,
          y: () => start(index).y,
          scaleX: () => start(index).scaleX,
          scaleY: () => start(index).scaleY,
          transformOrigin: '0 0',
        },
        { y: 0, scaleY: 1, scaleX: 3, duration: 0.5, ease: 'power2.inOut' },
        0,
      )
      .to(rail, { x: 0, scaleX: 1, duration: 0.5, ease: 'power3.inOut' }, 0.5)
  })
  timeline
    .to('.hero__move', { yPercent: -125, duration: 0.34, ease: 'power2.in', stagger: 0.04 }, 0.02)
    .to('.hero__status, .hero__intro', { autoAlpha: 0, duration: 0.2 }, 0)

  document.fonts.ready.then(() => ScrollTrigger.refresh())
}

export const Motion = () => {
  useEffect(() => {
    const html = document.documentElement
    window.__motion = true
    const stopReveals = watchReveals()

    if (!html.classList.contains('motion')) {
      html.classList.add('ready', 'open')
      return stopReveals
    }

    gsap.registerPlugin(ScrollTrigger)
    const context = gsap.context(() => openTheLine(html))
    html.classList.add('ready')

    return () => {
      stopReveals()
      context.revert()
    }
  }, [])

  return null
}
