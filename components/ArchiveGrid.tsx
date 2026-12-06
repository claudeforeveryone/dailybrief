'use client'

import { useMemo, useState, useEffect } from 'react'
import { BEATS } from '@/components/Beats'
import Figure from '@/components/Figure'
import type { Figure as FigureSpec } from '@/lib/articles'
import Reveal from '@/components/Reveal'

export interface ArchiveItem { slug: string; num: string; title: string; tag: string; date: string; readTime: string; intro: string; summary: string; figure?: FigureSpec }

/* The newest issue has its own band above this one, so the unfiltered archive starts at the second. */
export default function ArchiveGrid({ items }: { items: ArchiveItem[] }) {
  // Topic links are full page loads (/?topic=rates#issues), so reading the address once is enough.
  const [topic, setTopic] = useState<string | null>(null)
  useEffect(() => { setTopic(new URLSearchParams(window.location.search).get('topic')) }, [])

  const active = BEATS.find(t => t.key === topic)
  const list = useMemo(() => active ? items.filter(a => active.tags.includes(a.tag)) : items.slice(1), [items, active])
  const cards = list.slice(0, 3)
  const rows = list.slice(3)

  return (
    <div>
      <div className="sec-head">
        <div>
          <p className="eyebrow">Issues</p>
          <h2 className="t-display">{active ? active.name : 'Longer pieces.'}</h2>
        </div>
        {active
          ? <a href="/#issues" className="sec-link" onClick={() => setTopic(null)}>Show all {items.length}</a>
          : <span className="sec-note">Once a week I write one topic up properly. The daily emails aren&apos;t posted here.</span>}
      </div>

      <div className="arch-grid">
        {cards.map((a, i) => (
          <Reveal key={a.slug} delay={i * 80}>
            <a href={`/issues/${a.slug}`} className="arch-card">
              <div className="meta"><span className="t-mono arch-num">{a.num}</span><span className="t-mono">{a.tag}</span></div>
              <h3 className="t-display">{a.title}</h3>
              <p>{a.summary}</p>
              {a.figure && <div className="thumb"><Figure figure={a.figure} mini id={`m-${a.slug}`} /></div>}
              <div className="meta" style={{ marginTop: 14 }}><span className="t-mono">{a.date}</span><span className="t-mono">{a.readTime}</span></div>
            </a>
          </Reveal>
        ))}
      </div>

      {rows.length > 0 && (
        <div className="arch-list">
          {rows.map(a => (
            <a key={a.slug} href={`/issues/${a.slug}`} className="arch-row">
              <span className="t-mono">{a.num}</span>
              <span className="row-main"><span className="title">{a.title}</span><span className="summary">{a.summary}</span></span>
              <span className="t-mono">{a.tag}</span>
              <span className="t-mono">{a.date}</span>
            </a>
          ))}
        </div>
      )}
      {list.length === 0 && <p className="copy">Nothing filed under this topic yet.</p>}
    </div>
  )
}
