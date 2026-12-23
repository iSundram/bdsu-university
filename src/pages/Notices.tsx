import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { NOTICES, NEWS, type Notice } from '../data/site'
import { NoticeRow, NewsCard, SectionHead, Reveal } from '../components/ui'

const CATS = ['All', 'Admission', 'Notice', 'Recruitment', 'Event', 'Examination'] as const

export default function Notices() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<(typeof CATS)[number]>('All')

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase()
    return NOTICES.filter((n: Notice) => {
      if (cat !== 'All' && n.category !== cat) return false
      if (s && !n.title.toLowerCase().includes(s)) return false
      return true
    })
  }, [q, cat])

  return (
    <>
      <section className="page-hero">
        <div className="hero__glow hero__glow--mint" />
        <div className="container">
          <div className="page-hero__inner">
            <Reveal>
              <div className="page-hero__crumb"><Link to="/">Home</Link> / Notices & News</div>
              <span className="eyebrow" style={{ marginTop: 18 }}>Information Corner</span>
              <h1>Announcements, notices <em>& news.</em></h1>
              <p className="lead">
                Admissions, recruitment, examinations, events and achievements — everything official, in one place.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="notices-toolbar">
            <div className="search-box">
              <Search size={16} />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search notices…" aria-label="Search notices" />
            </div>
            <div className="filter-list">
              {CATS.map((c) => (
                <button key={c} className={`filter-pill ${cat === c ? 'is-active' : ''}`} onClick={() => setCat(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>
          <div className="explorer__count" style={{ marginBottom: 14 }}>
            Showing <b>{filtered.length}</b> of {NOTICES.length} notices
          </div>
          {filtered.length ? (
            <div className="notice-list notice-list--full">
              {filtered.map((n) => (
                <NoticeRow key={n.title} notice={n} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No notices match your search</h3>
              <p>Try another keyword or select a different category.</p>
            </div>
          )}
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="News, Events & Achievements"
            title={<>Life at BDSU, <em>in full colour.</em></>}
            copy="Celebrations, competitions, community service and milestones from our campus."
          />
          <div className="news-grid">
            {NEWS.map((n, i) => (
              <NewsCard key={n.title} item={n} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
