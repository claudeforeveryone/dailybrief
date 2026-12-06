'use client'

import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

/**
 * Scroll-driven motion for the public pages: parallax on the outlined section
 * numerals, rows that arrive one after another, charts that draw in, and the
 * rule under each section heading.
 *
 * Rules it follows so nothing can stay hidden:
 *  - the page is complete without this script; the masthead entrance is CSS
 *  - an element is only given a hidden start state if it is still below the
 *    fold when this runs, and every such tween plays once and then lets go
 *  - nothing runs under prefers-reduced-motion
 */
export default function PageMotion() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.registerPlugin(ScrollTrigger)
    const vh = window.innerHeight
    const below = (el: Element) => el.getBoundingClientRect().top > vh * 0.9
    const undo: (() => void)[] = []

    const ctx = gsap.context(() => {
      // Outlined numerals drift slower than the page.
      document.querySelectorAll<HTMLElement>('.sec-num').forEach(el => {
        gsap.fromTo(el, { y: 70 }, { y: -70, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } })
      })

      // Rows arrive one after another.
      document.querySelectorAll<HTMLElement>('.ledger, .arch-list, .beats').forEach(list => {
        if (!below(list)) return
        const rows = list.querySelectorAll<HTMLElement>(':scope > .ledger-row, :scope > .arch-row, :scope > .beat-wrap')
        if (!rows.length) return
        gsap.from(rows, { y: 18, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power2.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: list, start: 'top 88%', once: true } })
      })

      // Charts draw in: bars grow from the baseline, lines sweep left to right.
      document.querySelectorAll<SVGSVGElement>('.figure:not(.figure--mini) svg').forEach(svg => {
        if (!below(svg)) return
        const bars = svg.querySelectorAll('rect')
        const path = svg.querySelector<SVGPathElement>('path[stroke]')
        const dots = svg.querySelectorAll('circle')
        const st = { trigger: svg, start: 'top 88%', once: true }
        if (bars.length) gsap.from(bars, { scaleY: 0, transformOrigin: '50% 100%', duration: 0.8, stagger: 0.06, ease: 'power3.out', scrollTrigger: st })
        if (path) {
          const len = path.getTotalLength()
          gsap.fromTo(path, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut', clearProps: 'strokeDasharray,strokeDashoffset', scrollTrigger: st })
        }
        if (dots.length) gsap.from(dots, { scale: 0, transformOrigin: '50% 50%', duration: 0.4, stagger: 0.12, delay: 0.3, ease: 'power2.out', scrollTrigger: st })
      })

      // The single-number figures count up to their value.
      document.querySelectorAll<HTMLElement>('.figure--stat .big[data-count]').forEach(el => {
        if (!below(el)) return
        const end = Number(el.dataset.count)
        const final = el.textContent || ''
        if (!Number.isFinite(end)) return
        const decimals = Number.isInteger(end) ? 0 : 1
        const suffix = final.replace(/^[\d.,\s-]+/, '')
        const fmt = (v: number) => (Math.abs(end) >= 1000 ? Math.round(v).toLocaleString('en-CA') : v.toFixed(decimals)) + suffix
        const o = { v: 0 }
        undo.push(() => { el.textContent = final })
        gsap.to(o, { v: end, duration: 1.3, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v) }, onComplete: () => { el.textContent = final }, scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })

      // Section headings slide their underline in.
      document.querySelectorAll<HTMLElement>('.sec-head').forEach(el => {
        if (!below(el)) return
        gsap.fromTo(el, { '--head-scale': 0 }, { '--head-scale': 1, duration: 0.9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })
    })

    // Trigger positions move when photos and web fonts arrive, so measure again.
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    const imgs = Array.from(document.images).filter(i => !i.complete)
    imgs.forEach(i => i.addEventListener('load', refresh, { once: true }))
    document.fonts?.ready.then(refresh).catch(() => {})

    return () => {
      window.removeEventListener('load', refresh)
      imgs.forEach(i => i.removeEventListener('load', refresh))
      ctx.revert()
      undo.forEach(f => f())
    }
  }, [])
  return null
}
