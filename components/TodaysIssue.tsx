'use client'

import { useEffect, useRef, type ReactNode } from 'react'

/**
 * The latest weekly issue as a sheet of paper. It lies flat by default; once
 * this script runs, and only if the sheet is still below the fold, it starts
 * tilted back and settles flat as it scrolls into view.
 */
export default function TodaysIssue({ num, title, intro, date, readTime, href, children }: {
  num: string; title: string; intro: string; date: string; readTime: string; href: string; children?: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return
    el.classList.add('is-tilted')
    const io = new IntersectionObserver(entries => {
      if (entries.some(en => en.isIntersecting)) { el.classList.remove('is-tilted'); io.disconnect() }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0 })
    io.observe(el)
    return () => { io.disconnect(); el.classList.remove('is-tilted') }
  }, [])
  return (
    <div className="sheet-stage" ref={ref}>
      <article className="sheet">
        <div className="sheet-head">
          <span className="mast-word" aria-hidden="true">Daily<i>.</i>Brief</span>
          <span className="t-mono" style={{ color: 'var(--muted)' }}>{num} · {date}</span>
        </div>
        <h3 className="t-display"><a href={href}>{title}</a></h3>
        <p>{intro}</p>
        {children}
        <div className="sheet-foot">
          <a href={href} className="btn btn--ink">Read the issue</a>
          <span className="t-mono" style={{ color: 'var(--muted)' }}>{readTime}</span>
        </div>
        <div className="sheet-edge" aria-hidden="true" />
      </article>
    </div>
  )
}
