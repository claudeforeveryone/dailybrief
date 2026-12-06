import type { Metadata } from 'next'
import fs from 'fs'
import path from 'path'
import PublicNav from '@/components/PublicNav'
import PublicSubscribeForm from '@/components/PublicSubscribeForm'
import SiteFooter from '@/components/SiteFooter'
import { ARTICLES } from '@/lib/articles'
import { SITE_URL, AUTHOR_NAME, PERSON_ID } from '@/lib/seo'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Daily Brief RSS' }] } },
}

// The public archive is the fixed set of weekly issues in lib/articles.ts.
// Daily emails sent from the dashboard stay readable at their /issues/<slug>
// links but do not appear here, so test sends can never change the front page.
//
// Layout: one reading column, like a personal site. No hero, no feature
// card, no repeated sign-up bands. The form appears once.
export default function HomePage() {
  const hasPortrait = fs.existsSync(path.join(process.cwd(), 'public', 'joseph.jpg'))
  const hasTeam = fs.existsSync(path.join(process.cwd(), 'public', 'boardroom-team.jpg'))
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
      <PublicNav />
      <main id="main-content" className="home">
        <section className="home-intro" id="subscribe" aria-labelledby="intro-h">
          <h1 id="intro-h" className="sr-only">Daily Brief by Joseph Leung: a morning newsletter on economics and AI</h1>
          <div className="intro-row">
            {hasPortrait && (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="intro-photo" src="/joseph-face.jpg" alt="Joseph Leung" width={88} height={88} />
            )}
            <p className="intro-text">
              I&apos;m Joseph, a Grade 11 student in Richmond Hill. Each school morning I send a short email about one thing in the economy or AI: what moved, why, and what to watch. It goes out around 7 in English or Chinese, and it&apos;s free.
            </p>
          </div>
          <PublicSubscribeForm id="sub-front" />
        </section>

        <section className="home-list" id="issues" aria-labelledby="issues-h">
          <h2 id="issues-h">Longer pieces</h2>
          <p className="list-note">Once a week I write one topic up properly. The daily emails aren&apos;t posted here.</p>
          <ol className="post-list">
            {ARTICLES.map(a => (
              <li key={a.slug}>
                <a href={`/issues/${a.slug}`}>
                  <time>{a.date}</time>
                  <span className="post-title">{a.title}</span>
                  <span className="post-sum">{a.summary}</span>
                </a>
              </li>
            ))}
          </ol>
        </section>

        <section className="home-about" id="about" aria-labelledby="about-h">
          <h2 id="about-h">About</h2>
          <p>Most of what I read about AI is either a press release or a panic. So I read the earnings calls, the Bank of Canada statements and the model release notes, and write down what changed in plain words.</p>
          <p>I played chess at the national level for years, and the habit stuck: if a claim won&apos;t survive a second look, it doesn&apos;t go in. Outside of this I compete in business cases and run <a href="https://nerfchess.com" rel="noopener" target="_blank">NerfChess</a>, which I co-founded. <a href="/about">More about me</a>.</p>
          {hasTeam && (
            <figure className="team-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/boardroom-team.jpg" alt="Joseph Leung and his team in suits at the Rotman Boardroom case competition" width={960} height={720} loading="lazy" decoding="async" />
              <figcaption>My team at Rotman&apos;s Boardroom case competition. We finished top 12.</figcaption>
            </figure>
          )}
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listLd) }} />
      </main>
      <SiteFooter />
    </>
  )
}
