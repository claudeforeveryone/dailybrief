import type { Metadata } from 'next'
import PublicNav from '@/components/PublicNav'
import SmoothScroll from '@/components/SmoothScroll'
import PageMotion from '@/components/PageMotion'
import FrontPage from '@/components/hero/FrontPage'
import TodaysIssue from '@/components/TodaysIssue'
import Figure from '@/components/Figure'
import AboutCredentials from '@/components/AboutCredentials'
import Beats from '@/components/Beats'
import ArchiveGrid, { type ArchiveItem } from '@/components/ArchiveGrid'
import PublicSubscribeForm from '@/components/PublicSubscribeForm'
import SiteFooter from '@/components/SiteFooter'
import Reveal from '@/components/Reveal'
import { ARTICLES } from '@/lib/articles'
import { SITE_URL, AUTHOR_NAME, PERSON_ID } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Daily Brief RSS' }] } },
}

function shortNum(v: number, unit?: string) {
  const s = Math.abs(v) >= 1000 ? v.toLocaleString('en-CA') : Number.isInteger(v) ? String(v) : v.toFixed(1)
  return unit === '%' ? `${s}%` : s
}

// The public archive is the fixed set of weekly issues in lib/articles.ts.
// Daily emails sent from the dashboard stay readable at their /issues/<slug>
// links but do not appear here, so test sends can never change the front page.
//
// Layout: the newspaper front (masthead, hero, latest issue, numbered
// sections, closing band) carrying the first-person copy. Everything is in the
// server HTML and visible without scripts; motion is layered on afterwards.
export default function HomePage() {
  const items: ArchiveItem[] = ARTICLES.map(a => ({ slug: a.slug, num: a.num, title: a.title, tag: a.tag, date: a.date, readTime: a.readTime, intro: a.intro, summary: a.summary, figure: a.figure }))
  const latest = ARTICLES[0]
  const counts: Record<string, number> = {}
  for (const a of items) counts[a.tag] = (counts[a.tag] || 0) + 1
  const now = new Date()
  const dateline = now.toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Toronto' })
  const year = Number(now.toLocaleDateString('en-CA', { year: 'numeric', timeZone: 'America/Toronto' }))

  // The hero pile: the five newest issues, newest on top, each built from its own data.
  const pages = ARTICLES.slice(0, 5).reverse().map(a => {
    const data = a.figure?.data ?? []
    const max = Math.max(...data.map(d => Math.abs(d.value)), 1)
    return {
      num: a.num, title: a.title, tag: a.tag, summary: a.summary,
      date: a.date.replace(/, \d{4}$/, ''),
      points: a.sections.map(s => s.heading).filter((h): h is string => Boolean(h)).slice(0, 3),
      bars: data.length > 1 ? data.slice(0, 7).map(d => Math.round(Math.abs(d.value) / max * 100)) : [],
      stat: data.length === 1 ? { value: shortNum(data[0].value, a.figure.unit), label: data[0].label } : undefined,
    }
  })

  // The weekly pieces as an ordered list, so search engines can show them as one archive.
  const listLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Daily Brief weekly issues by ${AUTHOR_NAME}`,
    itemListOrder: 'https://schema.org/ItemListOrderDescending',
    numberOfItems: ARTICLES.length,
    itemListElement: ARTICLES.map((a, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/issues/${a.slug}`,
      name: a.title,
    })),
    author: { '@id': PERSON_ID },
  }

  return (
    <>
      <SmoothScroll />
      <PageMotion />
      <PublicNav />
      <main id="main-content">
        <FrontPage pages={pages} issueCount={ARTICLES.length} dateline={dateline} volume={`Vol. ${Math.max(1, year - 2025)}`} />

        {/* Latest issue */}
        <section className="band band--paper-2" id="latest" aria-labelledby="latest-h">
          <div className="wrap today-grid">
            <Reveal>
              <p className="eyebrow">Latest weekly issue</p>
              <h2 id="latest-h" className="t-display today-h">The long read.</h2>
              <p className="lede">Once a week I write one topic up properly: a few sections, a chart, and a position I am willing to defend. The daily brief lands in your inbox. The weekly issues live here.</p>
              <p className="today-links"><a href={`/issues/${latest.slug}`} className="btn btn--ink">Read {latest.num}</a><a href="#issues" className="sec-link">All {ARTICLES.length} issues</a></p>
            </Reveal>
            <TodaysIssue num={latest.num} title={latest.title} intro={latest.intro} date={latest.date} readTime={latest.readTime} href={`/issues/${latest.slug}`}>
              {latest.figure && <Figure figure={latest.figure} id={`f-${latest.slug}`} />}
            </TodaysIssue>
          </div>
        </section>

        {/* Issues */}
        <section className="band band--paper" id="issues">
          <div className="sec-num" aria-hidden="true">01</div>
          <div className="wrap">
            <ArchiveGrid items={items} />
          </div>
        </section>

        <hr className="rule" />

        {/* Topics */}
        <section className="band band--paper" id="topics" aria-labelledby="topics-h">
          <div className="sec-num" aria-hidden="true">02</div>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <p className="eyebrow">Topics</p>
                <h2 id="topics-h" className="t-display">What I cover.</h2>
              </div>
              <span className="sec-note">The same handful of beats, followed closely enough to notice when something actually changes. Pick one to filter the issues.</span>
            </div>
            <Beats counts={counts} />
          </div>
        </section>

        <hr className="rule" />

        {/* About */}
        <section className="band band--paper" id="about">
          <div className="sec-num" aria-hidden="true">03</div>
          <div className="wrap"><AboutCredentials /></div>
        </section>

        {/* Subscribe */}
        <section className="band band--ink closing" id="subscribe" aria-labelledby="subscribe-h">
          <div className="wrap closing-grid">
            <Reveal>
              <p className="eyebrow">Subscribe</p>
              <h2 id="subscribe-h" className="t-display">Tomorrow&apos;s issue, <em>7:00 AM.</em></h2>
            </Reveal>
            <Reveal delay={120}>
              <p className="copy closing-copy">Free. English or Chinese, daily or weekly. One click to leave.</p>
              <PublicSubscribeForm id="sub-closing" />
            </Reveal>
          </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      </main>
      <SiteFooter />
    </>
  )
}
