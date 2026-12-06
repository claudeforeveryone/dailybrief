import { HUB_URL } from '@/lib/seo'

export default function SiteFooter() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <a href="/" className="mast-brand"><span className="mast-word" aria-hidden="true">Daily<i>.</i>Brief</span><span className="sr-only">Daily Brief home</span></a>
        <nav aria-label="Footer">
          <a href="/#issues">Issues</a>
          <a href="/#topics">Topics</a>
          <a href="/about">About</a>
          <a href="/#subscribe">Subscribe</a>
          <a href="/preferences">Preferences</a>
          <a href="/feed.xml">RSS</a>
        </nav>
        <small>Written by <a href={HUB_URL} rel="author">Joseph Leung</a> in Richmond Hill, Ontario. &copy; {new Date().getFullYear()} Daily Brief. No tracking, no ads.</small>
      </div>
    </footer>
  )
}
