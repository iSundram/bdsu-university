import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowRight,
  Sparkles,
  GraduationCap,
  HeartHandshake,
  FlaskConical,
  Library,
  Home as HomeIcon,
  Trophy,
  Wifi,
  Bus,
  Stethoscope,
  ShieldCheck,
  Quote,
  ChevronLeft,
  ChevronRight,
  Check,
} from 'lucide-react'
import {
  UNIVERSITY,
  STATS,
  PROGRAMS,
  FACULTIES,
  NOTICES,
  NEWS,
  TESTIMONIALS,
  APPROVALS,
  LEADERSHIP,
} from '../data/site'
import { Reveal, Counter, Marquee, SectionHead, NoticeRow, NewsCard, ArrowLink, FacultyBadge } from '../components/ui'

const FEATURED = ['B.Tech. Computer Science & Engineering', 'B.Pharm', 'B.Sc. (Nursing)', 'BBA', 'LLB', 'B.Sc. (Hons.) Agriculture']

function Hero() {
  return (
    <section className="hero">
      <div className="hero__glow hero__glow--mint" />
      <div className="hero__glow hero__glow--saffron" />
      <div className="container">
        <div className="hero__grid">
          <div>
            <Reveal>
              <span className="hero__badge">
                <b><Sparkles size={12} /> {UNIVERSITY.admissionLine}</b>
                Garhwa, Jharkhand · Estd. 2023
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1>
                Where knowledge becomes <em>greatest wealth.</em>
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="hero__sub">
                Babu Dinesh Singh University brings medicine, engineering, pharmacy, nursing, law and the liberal arts
                together on one ambitious campus in Garhwa — shaping the leaders Jharkhand deserves.
              </p>
            </Reveal>
            <Reveal delay={220}>
              <div className="hero__actions">
                <Link to="/admissions" className="btn btn--dark">
                  Apply Now <ArrowUpRight size={17} />
                </Link>
                <Link to="/academics" className="btn btn--ghost">
                  Explore Programmes <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
            <Reveal delay={280}>
              <div className="hero__meta">
                <span><b>16</b> Faculties</span>
                <span><b>70+</b> Programmes</span>
                <span><b>10</b> Council Recognitions</span>
                <span><b>UGC</b> aligned</span>
              </div>
              <span className="hero__motto">{UNIVERSITY.motto}</span>
            </Reveal>
          </div>

          <Reveal delay={180}>
            <div className="hero__visual">
              <svg className="hero__ring" viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <path id="ringPath" d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0" />
                </defs>
                <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(18,36,27,0.16)" strokeWidth="1" />
                <text fill="var(--forest)" fontSize="8.4" fontWeight="700" letterSpacing="1.7">
                  <textPath href="#ringPath">BABU DINESH SINGH UNIVERSITY · ESTD 2023 ·</textPath>
                </text>
              </svg>
              <div className="hero__photo">
                <img src="/assets/campus-admin.jpg" alt="The administrative block of Babu Dinesh Singh University, Garhwa" />
              </div>
              <div className="hero__est">
                2023<small>Estd.</small>
              </div>
              <div className="hero__tag hero__tag--tl">
                <span className="hero__tag__dot"><GraduationCap size={17} /></span>
                <span>Admissions Open<small>Session 2026–27</small></span>
              </div>
              <div className="hero__tag hero__tag--br">
                <span className="hero__tag__dot"><Check size={17} /></span>
                <span>Recognised<small>UGC · AICTE · PCI · DCI</small></span>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="stats">
            {STATS.map((s) => (
              <div className="stats__item" key={s.label}>
                <Counter value={s.value} suffix={s.suffix} />
                <div className="stats__label">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function Why() {
  return (
    <section className="section section--paper" id="why">
      <div className="container">
        <SectionHead
          eyebrow="Why BDSU"
          title={<>More than a degree.<br /><em>A step toward your future.</em></>}
          copy="Great learning should fit life, support goals and help you make meaningful progress. BDSU brings academics, research, healthcare and community together in one place."
        />
        <div className="bento">
          <Reveal className="bento__card bento__card--wide bento__card--green">
            <span className="bento__index">01 / Academics</span>
            <span className="bento__icon"><FlaskConical size={21} /></span>
            <h3>Future-ready programmes.</h3>
            <p>
              From B.Tech. in AI and Cyber Security to B.Pharm, BDS, BHMS and MBA — our 16 faculties are built around the
              careers and healthcare needs of the 21st century.
            </p>
          </Reveal>
          <Reveal className="bento__card" delay={80}>
            <span className="bento__index">02</span>
            <span className="bento__icon"><HeartHandshake size={21} /></span>
            <h3>A community that cares.</h3>
            <p>Values-led education rooted in love, empathy, discipline and respect — nurturing global citizens.</p>
          </Reveal>
          <Reveal className="bento__card bento__card--mint" delay={140}>
            <span className="bento__index">03</span>
            <span className="bento__icon"><Library size={21} /></span>
            <h3>Learning beyond the classroom.</h3>
            <p>A stocked library, modern labs, Wi-Fi campus, hostels and a culture of research and innovation.</p>
          </Reveal>
          <Reveal className="bento__photo" delay={80}>
            <img src="/assets/campus-ground.jpg" alt="Green campus grounds at BDSU Garhwa" loading="lazy" />
            <span className="bento__caption">Campus · Garhwa, Jharkhand</span>
          </Reveal>
          <Reveal className="bento__card bento__card--saffron" delay={160}>
            <span className="bento__index">04</span>
            <span className="bento__icon"><Trophy size={21} /></span>
            <h3>Opportunity for all.</h3>
            <p>Affordable education, merit scholarships, fee waivers and support for the socially disadvantaged.</p>
          </Reveal>
          <Reveal className="bento__card" delay={220}>
            <span className="bento__index">05</span>
            <span className="bento__icon"><ShieldCheck size={21} /></span>
            <h3>Recognised & respected.</h3>
            <p>Aligned with UGC, AICTE, PCI, DCI, NCH, BCI, NCTE and NMC — a degree that carries weight.</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ProgramsPreview() {
  const featured = FEATURED.map((n) => PROGRAMS.find((p) => p.name === n)).filter(Boolean) as typeof PROGRAMS
  return (
    <section className="section" id="programs">
      <div className="container">
        <SectionHead
          eyebrow="Academic Programmes"
          title={<>Skills worth <em>investing in.</em></>}
          copy="Seventy-plus programmes across health sciences, engineering, management, law, sciences and the humanities."
          aside={<Link to="/academics" className="btn btn--ghost">View all programmes <ArrowUpRight size={16} /></Link>}
        />
        <div className="prog-grid">
          {featured.map((p, i) => {
            const f = FACULTIES.find((x) => x.id === p.faculty)
            return (
              <Reveal key={p.name} delay={i * 60}>
                <Link to={`/academics?programme=${encodeURIComponent(p.name)}`} className="prog-card" style={{ height: '100%' }}>
                  <div className="prog-card__top">
                    <span className="prog-card__dot">{p.name.replace(/[^A-Za-z]/g, '').slice(0, 1) || 'P'}</span>
                    <span className="pill pill--outline">{p.level}</span>
                  </div>
                  <h3>{p.name}</h3>
                  <p>{f?.blurb}</p>
                  <div className="prog-card__meta">
                    <span>{p.duration}</span>
                    <span>{f?.short}</span>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
        <div style={{ marginTop: 26, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {FACULTIES.map((f) => (
            <Link key={f.id} to={`/academics?faculty=${f.id}`} className="filter-pill">{f.short}</Link>
          ))}
        </div>
      </div>
    </section>
  )
}

function Chancellor() {
  const chancellor = LEADERSHIP[0]
  return (
    <section className="section section--paper">
      <div className="container">
        <div className="chancellor">
          <Reveal>
            <div className="chancellor__photo">
              <img src="/assets/chancellor.jpg" alt="Chancellor Dinesh Prasad Singh" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="chancellor__quote">
              <span className="eyebrow">Chancellor's Desk</span>
              <blockquote style={{ marginTop: 18 }}>
                “Education is for improving the lives of others and for leaving your community and world better than you found it.”
              </blockquote>
              <p className="chancellor__body">
                It is my proud privilege to welcome you to Babu Dinesh Singh University — a beacon of higher education where
                knowledge is cultivated and aspirations find wings. Our university is committed to academic excellence,
                innovation and research with a global perspective.
              </p>
              <div className="chancellor__sig">
                <div>
                  <strong>{chancellor.name}</strong>
                  <small>{chancellor.role} · {UNIVERSITY.trust}</small>
                </div>
                <Link to="/about" className="link-arrow" style={{ marginLeft: 'auto' }}>
                  Read message <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CampusLife() {
  const chips = ['Hostel', 'Wi-Fi Campus', 'Sports Ground', 'Library', 'Canteen', 'Yoga Centre', 'Medical', 'NCC / NSS', 'Guest House', 'Transport']
  return (
    <section className="section" id="campus">
      <div className="container">
        <SectionHead
          eyebrow="Campus Life"
          title={<>A campus that <em>feels like home.</em></>}
          copy="Grow academically, socially and personally — with clubs, arts, sports and a community that has your back."
          aside={<Link to="/campus" className="btn btn--ghost">Explore campus <ArrowUpRight size={16} /></Link>}
        />
        <div className="campus-grid">
          <Reveal className="campus-grid__item" delay={0}>
            <img src="/assets/campus-admin.jpg" alt="BDSU administrative block and gardens" loading="lazy" />
            <span className="campus-grid__label">The Heart of Campus<small>Administrative Block, Farathiya</small></span>
          </Reveal>
          <Reveal className="campus-grid__item" delay={80}>
            <img src="/assets/event-1.jpg" alt="Vishwakarma Puja celebration at BDSU" loading="lazy" />
            <span className="campus-grid__label">Festivals & Culture<small>Vishwakarma Puja 2026</small></span>
          </Reveal>
          <Reveal className="campus-grid__item" delay={140}>
            <img src="/assets/event-3.jpg" alt="Sapling plantation drive" loading="lazy" />
            <span className="campus-grid__label">Green Campus<small>5,000+ saplings planted</small></span>
          </Reveal>
          <Reveal className="campus-grid__item" delay={200}>
            <img src="/assets/campus-ground.jpg" alt="Campus grounds" loading="lazy" />
            <span className="campus-grid__label">Play. Rest. Belong.<small>Sports & open spaces</small></span>
          </Reveal>
          <Reveal className="campus-grid__item" delay={260}>
            <img src="/assets/event-2.jpg" alt="Law department students at a competition" loading="lazy" />
            <span className="campus-grid__label">Clubs & Competitions<small>Law, pharmacy, nursing & more</small></span>
          </Reveal>
        </div>
        <Reveal>
          <div className="facility-chips">
            {chips.map((c) => (
              <span className="pill pill--outline" key={c}>{c}</span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function NoticesAndNews() {
  const [tab, setTab] = useState<'notices' | 'news'>('notices')
  return (
    <section className="section section--paper" id="notices">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__copy">
            <span className="eyebrow">Notice & News</span>
            <h2>Popular events & <em>notices.</em></h2>
          </Reveal>
          <Reveal delay={100}>
            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <div className="tabs">
                <button className={tab === 'notices' ? 'is-active' : ''} onClick={() => setTab('notices')}>Notices</button>
                <button className={tab === 'news' ? 'is-active' : ''} onClick={() => setTab('news')}>News & Events</button>
              </div>
              <Link to="/notices" className="link-arrow">View all <ArrowUpRight size={14} /></Link>
            </div>
          </Reveal>
        </div>

        {tab === 'notices' ? (
          <Reveal>
            <div className="notice-list">
              {NOTICES.slice(0, 8).map((n) => (
                <NoticeRow key={n.title} notice={n} />
              ))}
            </div>
          </Reveal>
        ) : (
          <div className="news-grid">
            {NEWS.slice(0, 6).map((n, i) => (
              <NewsCard key={n.title} item={n} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

function Approvals() {
  return (
    <section className="approvals">
      <div className="approvals__label">Recognition & Approvals</div>
      <div className="marquee">
        <div className="approvals__track">
          {[...APPROVALS, ...APPROVALS].map((a, i) => (
            <div className="approvals__item" key={i} aria-hidden={i >= APPROVALS.length}>
              <img src={a.src} alt={a.name} loading="lazy" />
              <span>{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <section className="section">
      <div className="container">
        <div className="testimonials">
          <Reveal>
            <div>
              <span className="eyebrow">Student Voices</span>
              <h2 style={{ marginTop: 16 }}>What our students <em>have to say.</em></h2>
              <p style={{ marginTop: 18, maxWidth: '42ch' }}>
                Real words from the people who study, live and grow at BDSU Garhwa.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 24, fontSize: '0.78rem', color: 'var(--muted)', fontWeight: 600 }}>
                <Quote size={16} style={{ color: 'var(--saffron)' }} /> {String(i + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </div>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="testimonial__card">
              <p className="testimonial__quote">“{t.quote}”</p>
              <div className="testimonial__foot">
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </div>
                <div className="testimonial__nav">
                  <button onClick={() => go(-1)} aria-label="Previous testimonial"><ChevronLeft size={17} /></button>
                  <button onClick={() => go(1)} aria-label="Next testimonial"><ChevronRight size={17} /></button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal>
          <div className="cta-band grain">
            <div>
              <div className="cta-band__motto">{UNIVERSITY.motto}</div>
              <h2>Earn your degree. <em>Build your future.</em></h2>
              <p>
                Admissions are open for the 2026–27 session. Download the prospectus, talk to our admissions team, or walk into
                our Garhwa campus — we would love to meet you.
              </p>
            </div>
            <div className="cta-band__actions">
              <Link to="/admissions" className="btn btn--saffron">Start your application <ArrowUpRight size={16} /></Link>
              <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--light">
                Download prospectus <ArrowUpRight size={16} />
              </a>
              <Link to="/contact" className="btn btn--ghost" style={{ borderColor: 'rgba(251,249,243,0.3)', color: 'var(--paper)' }}>
                Talk to admissions
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={['Admissions Open 2026–27', '16 Faculties', '70+ Programmes', 'Merit Scholarships', 'UGC · AICTE · PCI · DCI', 'Garhwa, Jharkhand']} />
      <Why />
      <ProgramsPreview />
      <Chancellor />
      <CampusLife />
      <NoticesAndNews />
      <Approvals />
      <Testimonials />
      <CtaBand />
    </>
  )
}
