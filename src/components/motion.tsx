'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { Draggable } from 'gsap/Draggable'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

declare global {
  interface Window {
    __motion?: boolean
  }
}

/** Reveals: anything marked data-reveal drops in once, when it scrolls into view. */
const watchReveals = () => {
  const targets = document.querySelectorAll('[data-reveal]:not([data-reveal="now"])')
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  targets.forEach((target) => observer.observe(target))
  return () => observer.disconnect()
}

/** Hero stickers: each can be picked up and moved, and drifts at its own speed as the page scrolls. */
const playWithStickers = () => {
  const hero = document.querySelector<HTMLElement>('.hero')
  if (!hero) return
  // Touch screens keep the stickers still, so a swipe over one still scrolls the page.
  if (matchMedia('(hover: hover)').matches) Draggable.create('.sticker', {
    bounds: hero,
    zIndexBoost: true,
    onPress() {
      this.target.classList.add('held')
    },
    onRelease() {
      this.target.classList.remove('held')
    },
  })
  gsap.utils.toArray<HTMLElement>('.sticker__drift').forEach((drift) => {
    const speed = Number(drift.dataset.speed ?? 1)
    gsap.to(drift, { y: -140 * speed, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 } })
  })
  gsap.to('.hero__name', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.4 } })
}

/** Work cards: as the next card lands, the one under it sinks back and its screenshot straightens. */
const stackCards = () => {
  const items = gsap.utils.toArray<HTMLElement>('.stack__item')
  items.forEach((item, index) => {
    const card = item.querySelector<HTMLElement>('.card')
    const shot = item.querySelector<HTMLElement>('.card__shot')
    const next = items[index + 1]
    if (shot) {
      gsap.fromTo(shot, { rotate: 7, yPercent: 10 }, { rotate: -2, yPercent: 0, ease: 'none', scrollTrigger: { trigger: item, start: 'top bottom', end: 'top 20%', scrub: 0.4 } })
    }
    if (card && next) {
      gsap.to(card, { scale: 0.93, ease: 'none', scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: 0.3 } })
    }
  })
}

/** Case study screens straighten as they arrive. */
const settleShots = () => {
  gsap.utils.toArray<HTMLElement>('[data-settle]').forEach((shot, index) => {
    const from = index % 2 === 0 ? -3 : 3
    gsap.fromTo(shot, { rotate: from }, { rotate: 0, ease: 'none', scrollTrigger: { trigger: shot, start: 'top bottom', end: 'top 35%', scrub: 0.4 } })
  })
}

/** The header steps aside while reading down and comes back on the way up. */
const tuckHeader = (html: HTMLElement) => {
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => html.classList.toggle('tucked', self.direction === 1 && self.scroll() > 160),
  })
}

export const Motion = () => {
  useEffect(() => {
    const html = document.documentElement
    window.__motion = true
    html.classList.add('ready')
    if (!html.classList.contains('motion')) return

    gsap.registerPlugin(ScrollTrigger, Draggable)
    const stopReveals = watchReveals()
    const context = gsap.context(() => {
      tuckHeader(html)
      playWithStickers()
      stackCards()
      settleShots()
    })
    document.fonts.ready.then(() => ScrollTrigger.refresh())

    return () => {
      stopReveals()
      context.revert()
    }
  }, [])

  return null
}
