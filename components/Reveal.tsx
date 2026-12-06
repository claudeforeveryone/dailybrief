import type { ReactNode, CSSProperties } from 'react'

/* Content shows straight away. The old fade-and-rise left whole sections blank
   until they were scrolled to, and on some phones they never appeared. */
export default function Reveal({ children, className = '', style, as: Tag = 'div' }: {
  children: ReactNode; delay?: number; className?: string; style?: CSSProperties; as?: 'div' | 'section' | 'li' | 'article'
}) {
  const T = Tag as unknown as 'div'
  return <T className={className || undefined} style={style}>{children}</T>
}
