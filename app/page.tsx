import type { Metadata } from 'next'
import fs from 'fs'
import path from 'path'
import PublicNav from '@/components/PublicNav'
import PublicSubscribeForm from '@/components/PublicSubscribeForm'
import SiteFooter from '@/components/SiteFooter'
import Figure from '@/components/Figure'
import { ARTICLES } from '@/lib/articles'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  alternates: { canonical: '/', types: { 'application/rss+xml': [{ url: '/feed.xml', title: 'Daily Brief RSS' }] } },
}

// The public archive is the fixed set of weekly issues in lib/articles.ts.
// Daily emails sent from the dashboard stay readable at their /issues/<slug>
// links but do not appear here, so test sends can never change the front page.
export default function HomePage() {
  const [lead, ...rest] = ARTICLES
  const hasPortrait = fs.existsSync(path.join(process.cwd(), 'public', 'joseph.jpg'))
  const dateline = new Date().toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Toronto' })

  return (
    <>
      <PublicNav />
      <main id="main-content">
        <section className="front" aria-label="Daily Brief front page">
          <div className="wrap">
            <header className="masthead">
              <div className="masthead-line">
                <span>{dateline}</span>
                <span>Richmond Hill, Ontario</span>
              </div>
              <div className="masthead-word" aria-hidden="true">Daily<i>.</i>Brief</div>
              <div className="masthead-line masthead-line--sub">
                <span>Economics and AI, in English and Chinese</span>
                <span>Free, about 7:00 AM Eastern</span>
              </div>
            </header>

            <div className="front-grid">
              <div className="front-pitch">
                <h1 className="t-display">The economy and AI, explained before school.</h1>
                <p className="lede">
                  One topic a morning: what actually moved, why it matters if you are not a fund manager, and what to watch next. Five minutes, written by a Grade 11 student in Richmond Hill.
                </p>
                <PublicSubscribeForm id="sub-front" />
                <div className="byline">
                  <div className="byline-photo">
                    {hasPortrait
                      // eslint-disable-next-line @next/next/no-img-element
                      ? <img src="/joseph.jpg" alt="Joseph Leung" width={96} height={96} />
                      : <span aria-hidden="true">J</span>}
                  </div>
                  <p>
                    <strong>Joseph Leung</strong>
                    <span>Grade 11, Richmond Hill. Three-time national team chess champion. <a href="/about">More about me</a></span>
                  </p>
                </div>
              </div>

              {lead && (
                <article className="lead-story">
                  <p className="kicker">Latest issue <span>{lead.num}, {lead.date}</span></p>
                  <h2 className="t-display"><a href={`/issues/${lead.slug}`}>{lead.title}</a></h2>
                  <p className="lead-intro">{lead.intro}</p>
                  {lead.figure && <Figure figure={lead.figure} id={`lead-${lead.slug}`} />}
                  <a className="read-link" href={`/issues/${lead.slug}`}>Read the issue, {lead.readTime.replace(' read', '')}</a>
                </article>
              )}
            </div>
          </div>
        </section>

        <section className="section" id="issues" aria-labelledby="issues-h">
          <div className="wrap">
            <div className="sec-head">
              <h2 className="t-display" id="issues-h">Every weekly issue</h2>
              <span className="sec-note">{ARTICLES.length} so far. The daily brief goes by email.</span>
            </div>
            <ol className="arch-list">
              {[lead, ...rest].filter(Boolean).map(a => (
                <li key={a.slug}>
                  <a href={`/issues/${a.slug}`} className="arch-row">
                    <span className="num">{a.num}</span>
                    <span className="row-main">
                      <span className="title">{a.title}</span>
                      <span className="summary">{a.summary}</span>
                    </span>
                    <span className="row-meta"><span>{a.tag}</span><span>{a.date}</span></span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--tint" id="about" aria-labelledby="about-h">
          <div className="wrap about-strip">
            <div className="about-photo">
              {hasPortrait
                // eslint-disable-next-line @next/next/no-img-element
                ? <img src="/joseph.jpg" alt="Joseph Leung, writer of Daily Brief" width={841} height={1036} loading="lazy" decoding="async" />
                : <div className="portrait-mono" aria-hidden="true"><span>J.</span></div>}
            </div>
            <div className="about-text">
              <h2 className="t-display" id="about-h">Why read a student&apos;s newsletter</h2>
              <p>Most coverage of AI is either a press release or a panic. I read the earnings calls, the central bank statements and the model release notes, then write down what changed and why it matters to someone who is not a fund manager.</p>
              <p>Chess taught me to sit with a position until I understand it. That is the whole method here: if a claim will not survive a second look, it does not go in.</p>
              <a className="read-link" href="/about">About Joseph Leung</a>
            </div>
          </div>
        </section>

        <section className="section band--ink closing" id="subscribe" aria-labelledby="sub-h">
          <div className="wrap closing-grid">
            <h2 className="t-display" id="sub-h">Get tomorrow&apos;s issue at 7:00 AM.</h2>
            <div>
              <p className="closing-copy">Free. English or Chinese, daily or weekly. One click to leave, and the list is never sold.</p>
              <PublicSubscribeForm id="sub-closing" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
