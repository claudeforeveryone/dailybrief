'use client'

import { useState, useEffect } from 'react'

const LINKS = [
  { href: '/#issues', label: 'Issues' },
  { href: '/#topics', label: 'Topics' },
  { href: '/about', label: 'About' },
]

export default function PublicNav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) { document.body.style.overflow = ''; return }
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <>
      <header className={`mast${scrolled || open ? ' is-scrolled' : ''}`}>
        <a href="/" className="mast-brand">
          <span className="mast-word" aria-hidden="true">Daily<i>.</i>Brief</span>
          <span className="sr-only">Daily Brief home</span>
        </a>
        <nav aria-label="Sections">
          <ul className="mast-links">
            {LINKS.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        <div className="mast-right">
          <a className="btn btn--red hide-sm" href="/#subscribe">Subscribe</a>
          <button className="mast-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="drawer">{open ? 'Close' : 'Menu'}</button>
        </div>
      </header>

      {open && (
        <div className="drawer" id="drawer">
          {LINKS.map(l => <a key={l.href} href={l.href} className="big t-display" onClick={() => setOpen(false)}>{l.label}</a>)}
          <a href="/#subscribe" className="btn btn--red drawer-cta" onClick={() => setOpen(false)}>Subscribe</a>
        </div>
      )}
    </>
  )
}
