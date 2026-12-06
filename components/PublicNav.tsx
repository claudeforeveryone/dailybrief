'use client'

import { useState, useEffect } from 'react'
import PublicSubscribeForm from '@/components/PublicSubscribeForm'

const LINKS = [
  { href: '/#issues', label: 'Issues' },
  { href: '/about', label: 'About' },
  { href: '/#subscribe', label: 'Subscribe' },
]

export default function PublicNav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) { document.body.style.overflow = ''; return }
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  return (
    <>
      <header className="mast">
        <a href="/" className="mast-brand">
          <span className="mast-word">Daily<i>.</i>Brief</span>
          <span className="sr-only">home</span>
        </a>
        <nav aria-label="Sections">
          <ul className="mast-links">
            {LINKS.map(l => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        <button className="mast-toggle" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-controls="drawer">{open ? 'Close' : 'Menu'}</button>
      </header>

      {open && (
        <div className="drawer" id="drawer">
          {LINKS.map(l => <a key={l.href} href={l.href} className="big" onClick={() => setOpen(false)}>{l.label}</a>)}
          <div className="drawer-form">
            <PublicSubscribeForm id="sub-drawer" />
          </div>
        </div>
      )}
    </>
  )
}
