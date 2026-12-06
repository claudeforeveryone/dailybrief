'use client'

import { useEffect, useRef, type ReactNode, type CSSProperties } from 'react'

/**
 * Fade-and-rise once when the element scrolls into view.
 *
 * Content is visible by default. The hidden state is only applied here, by the
 * same script that reveals it again, and only to elements that are still below
 * the fold. Anything already on screen, any very tall block, and every reader
 * with reduced motion or no IntersectionObserver simply keeps the content as is.
 */
export default function Reveal({ children, delay = 0, className = '', style, as: Tag = 'div' }: {
  children: ReactNode; delay?: number; className?: string; style?: CSSProperties; as?: 'div' | 'section' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement | null>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const vh = window.innerHeight
    if (r.top < vh * 0.95 || r.height > vh * 1.5) return
    el.classList.add('reveal-armed')
    const show = () => { el.classList.add('is-in'); io.disconnect() }
    const io = new IntersectionObserver(entries => {
      if (entries.some(en => en.isIntersecting)) show()
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0 })
    io.observe(el)
    return () => { io.disconnect(); el.classList.remove('reveal-armed', 'is-in') }
  }, [])
  const T = Tag as unknown as 'div'
  return <T ref={ref as React.RefObject<HTMLDivElement>} className={`reveal ${className}`.trim()} style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}>{children}</T>
}
