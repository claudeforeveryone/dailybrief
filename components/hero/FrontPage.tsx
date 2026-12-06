import fs from 'fs'
import path from 'path'
import PublicSubscribeForm from '@/components/PublicSubscribeForm'
import IssueStack, { type StackPage } from '@/components/hero/IssueStack'

export default function FrontPage({ pages, issueCount, dateline, volume }: { pages: StackPage[]; issueCount: number; dateline: string; volume: string }) {
  const hasFace = fs.existsSync(path.join(process.cwd(), 'public', 'joseph-face.jpg'))
  return (
    <section className="front" id="top" aria-labelledby="front-h">
      <div className="wrap">
        <header className="masthead">
          <div className="masthead-word" aria-hidden="true">Daily<i>.</i>Brief</div>
          <div className="masthead-line">
            <span>{volume} · No. {String(issueCount).padStart(3, '0')}</span>
            <span className="t-serif-i">{dateline}</span>
            <span>Richmond Hill, Ontario · Free</span>
          </div>
        </header>

        <div className="front-grid">
          <div className="front-pitch">
            <div className="front-kicker"><span className="t-mono">Economics and AI</span><span className="t-mono">Daily and weekly</span></div>
            <h1 id="front-h" className="t-display">
              <span className="sr-only">Daily Brief by Joseph Leung: a morning newsletter on economics and AI. </span>
              The economy and AI, explained <em>before school.</em>
            </h1>
            <p className="lede">
              I&apos;m Joseph, a Grade 11 student in Richmond Hill. Each school morning I send a short email about one thing in the economy or AI: what moved, why, and what to watch. It goes out around 7 in English or Chinese, and it&apos;s free.
            </p>
            <div className="front-form"><PublicSubscribeForm id="sub-front" /></div>
            <div className="byline">
              <div className="byline-photo">
                {hasFace
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src="/joseph-face.jpg" alt="Joseph Leung" width={128} height={128} />
                  : <span aria-hidden="true">J</span>}
              </div>
              <div>
                <strong>Written by Joseph Leung</strong>
                <span>Grade 11, Richmond Hill. Three-time national team chess champion. <a href="/about">More about me</a></span>
              </div>
            </div>
          </div>
          <IssueStack pages={pages} />
        </div>
      </div>
    </section>
  )
}
