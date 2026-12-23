import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { FACULTIES, type Notice, type NewsItem } from '../data/site'

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export function Counter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const dur = 1500
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / dur)
          const eased = 1 - Math.pow(1 - p, 3)
          setN(Math.round(value * eased))
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])
  return (
    <span ref={ref} className="stats__num">
      {n.toLocaleString('en-IN')}
      <span>{suffix}</span>
    </span>
  )
}

export function Marquee({ items, className = 'band' }: { items: string[]; className?: string }) {
  const doubled = [...items, ...items]
  return (
    <div className={className}>
      <div className="marquee">
        <div className="marquee__track">
          {doubled.map((t, i) => (
            <span className="band__item" key={i} aria-hidden={i >= items.length}>
              {t} <i>✦</i>
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export function SectionHead({
  eyebrow,
  title,
  copy,
  aside,
}: {
  eyebrow: string
  title: ReactNode
  copy?: string
  aside?: ReactNode
}) {
  return (
    <div className="section-head">
      <Reveal className="section-head__copy">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {copy && <p>{copy}</p>}
      </Reveal>
      {aside && <Reveal delay={120}>{aside}</Reveal>}
    </div>
  )
}

export function NoticeRow({ notice }: { notice: Notice }) {
  const d = new Date(notice.date + 'T00:00:00')
  const date = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
  const inner = (
    <>
      <span className="notice-row__date">{date}</span>
      <span className="notice-row__title">{notice.title}</span>
      <span className="notice-row__cat" data-cat={notice.category}>
        {notice.category}
      </span>
    </>
  )
  return notice.href ? (
    <a className="notice-row" href={notice.href} target="_blank" rel="noreferrer">
      {inner}
      <ArrowUpRight size={16} className="notice-row__link" style={{ display: 'block' }} />
    </a>
  ) : (
    <div className="notice-row">{inner}</div>
  )
}

export function NewsCard({ item, index = 0 }: { item: NewsItem; index?: number }) {
  return (
    <Reveal delay={index * 70}>
      <article className="news-card" style={{ height: '100%' }}>
        <div className="news-card__img">
          <img src={item.image} alt={item.title} loading="lazy" />
        </div>
        <div className="news-card__body">
          <div className="news-card__meta">
            <span>{item.tag}</span>
            {new Date(item.date + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
          </div>
          <h3>{item.title}</h3>
          <p>{item.excerpt}</p>
          <a className="link-arrow" href="https://bdsu.ac.in/" target="_blank" rel="noreferrer">
            Read More <ArrowUpRight size={15} />
          </a>
        </div>
      </article>
    </Reveal>
  )
}

export function FacultyBadge({ faculty, small = false }: { faculty: string; small?: boolean }) {
  const f = FACULTIES.find((x) => x.id === faculty)
  const tone = f?.tone ?? 'mint'
  const bg =
    tone === 'saffron' ? '#fbe7c4' : tone === 'lavender' ? 'var(--lavender)' : tone === 'sky' ? 'var(--sky)' : tone === 'clay' ? '#f7d9cd' : 'var(--mint-soft)'
  return (
    <span className="pill" style={{ background: bg, fontSize: small ? '0.64rem' : '0.68rem' }}>
      {f?.short ?? faculty}
    </span>
  )
}

export function ArrowLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <a className="link-arrow" href={to}>
      {children} <ArrowRight size={15} />
    </a>
  )
}

export function formatDate(d: string) {
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
