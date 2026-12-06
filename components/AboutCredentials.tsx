import fs from 'fs'
import path from 'path'
import Reveal from '@/components/Reveal'
import { CHESS_PROFILES, PROFILE_LINKS } from '@/lib/seo'

const LINK = { textDecoration: 'none', borderBottom: '1px solid currentColor' } as const

export default function AboutCredentials() {
  const has = (f: string) => fs.existsSync(path.join(process.cwd(), 'public', f))
  const hasPortrait = has('joseph.jpg')
  const hasTeam = has('boardroom-team.jpg')
  return (
    <div className="about-grid">
      <div className="about-photos">
        <Reveal>
          <div className="portrait">
            {/* Drop a photo at public/joseph.jpg to replace the monogram. */}
            {hasPortrait
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src="/joseph.jpg" alt="Joseph Leung, founder and writer of Daily Brief" width={841} height={1036} loading="lazy" decoding="async" />
              : <div className="portrait-mono" aria-hidden="true"><span>J.</span></div>}
            <div className="portrait-cap">
              <span className="t-mono">Joseph Leung</span>
              <span className="t-mono">Richmond Hill, ON</span>
            </div>
          </div>
        </Reveal>
        {hasTeam && (
          <Reveal delay={120}>
            <figure className="team-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/boardroom-team.jpg" alt="Joseph Leung and his team in suits at the Rotman Boardroom case competition" width={960} height={720} loading="lazy" decoding="async" />
              <figcaption>My team at Rotman&apos;s Boardroom case competition. We finished top 12.</figcaption>
            </figure>
          </Reveal>
        )}
      </div>

      <div className="about">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="t-display">I write this before school.</h2>
          <p className="copy">
            Most of what I read about AI is either a press release or a panic. So I read the earnings calls, the Bank of Canada statements and the model release notes, and write down what changed in plain words.
          </p>
          <p className="copy">
            I played chess at the national level for years, and the habit stuck: if a claim won&apos;t survive a second look, it doesn&apos;t go in. Outside of this I compete in business cases and run <a href={PROFILE_LINKS.nerfchess} rel="noopener" target="_blank">NerfChess</a>, which I co-founded. <a href="/about">More about me</a>.
          </p>
        </Reveal>

        <dl className="ledger">
          <div className="ledger-row"><dt className="t-mono">Chess</dt><dd>Ontario school team champion, Team Ontario in the Ontario vs Quebec match (2024 to 2026), 6th of 122 in U14 at the 2024 Canadian Youth Chess Championship. Records: (<a href={CHESS_PROFILES.fide.url} rel="me noopener" target="_blank" style={LINK}>FIDE</a>, <a href={CHESS_PROFILES.cfc.url} rel="me noopener" target="_blank" style={LINK}>CFC</a>).</dd></div>
          <div className="ledger-row"><dt className="t-mono">Business</dt><dd>Top 12 team at the Rotman Boardroom case competition. Co-founder of NerfChess.</dd></div>
          <div className="ledger-row"><dt className="t-mono">School</dt><dd>Grade 11, York Region District School Board.</dd></div>
          <div className="ledger-row"><dt className="t-mono">This brief</dt><dd>Written every school morning, sent about 7:00 AM Eastern, in English and Simplified Chinese.</dd></div>
        </dl>
      </div>
    </div>
  )
}
