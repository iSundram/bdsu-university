import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  ArrowRight,
  Plus,
  GraduationCap,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Quote,
  MapPin,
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
import { Reveal, Counter, Marquee, SectionHead, NoticeRow, NewsCard, FacultyBadge } from '../components/ui'

const FEATURED = [
  { name: 'B.Tech. Computer Science & Engineering', code: 'CSE', tone: 'mint', blurb: 'Algorithms, systems, AI and software engineering in one forward-looking degree.' },
  { name: 'B.Pharm', code: 'Pharm', tone: 'lav', blurb: 'Pharmaceutical sciences with modern laboratories and strong clinical foundations.' },
  { name: 'B.Sc. (Nursing)', code: 'NUR', tone: 'yellow', blurb: 'Compassionate, skilled care — preparing nurses who lead at the bedside.' },
  { name: 'BBA', code: 'BBA', tone: 'sky', blurb: 'Enterprise, leadership and decision-making for tomorrow’s managers.' },
  { name: 'LLB', code: 'LLB', tone: 'orange', blurb: 'Rigorous legal education and advocacy skills rooted in justice.' },
  { name: 'B.Sc. (Hons.) Agriculture', code: 'Agri', tone: 'mint', blurb: 'Science, sustainability and the future of farming in Jharkhand.' },
]

function Hero() {
  return (
    <section className="hero">
      <div className="hero__card">
        <div className="container">
          <div className="hero__grid">
            <div className="hero__copy">
              <Reveal>
                <span className="hero__eyebrow"><i>✦</i> Your future, your way · {UNIVERSITY.admissionLine}</span>
              </Reveal>
              <Reveal delay={70}>
                <h1>
                  <span>Knowledge is</span>
                  <em>greatest wealth.</em>
                </h1>
              </Reveal>
              <Reveal delay={140}>
                <div className="hero__actions">
                  <Link to="/academics" className="btn btn--light">
                    Explore Programmes <ArrowUpRight size={16} />
                  </Link>
                  <Link to="/admissions" className="btn btn--glass">
                    Apply Now <ArrowRight size={15} />
                  </Link>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <p className="hero__p">
                  A state private university in Garhwa bringing medicine, engineering, pharmacy, nursing, law and the
                  liberal arts together — shaping leaders who build a better Jharkhand.
                </p>
              </Reveal>
              <Reveal delay={250}>
                <div className="hero__chips">
                  <span className="hero__chip"><MapPin size={12} /> Garhwa, Jharkhand</span>
                  <span className="hero__chip"><GraduationCap size={12} /> Estd. 2023</span>
                  <span className="hero__chip"><Sparkles size={12} /> 70+ programmes</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={140}>
              <div className="hero__media">
                <div className="hero__dots" />
                <div className="hero__imgwrap">
                  <img src="/assets/campus-admin.jpg" alt="Babu Dinesh Singh University campus, Garhwa" />
                </div>
                <div className="hero__sticker">
                  2023<small>Estd.</small>
                </div>
                <div className="hero__float">
                  <span className="hero__float__dot" />
                  <span>Admissions Open<small>Session 2026–27</small></span>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <div className="hero__stats">
              {STATS.map((s, i) => (
                <div className="hero-stat" key={s.label}>
                  <div className="hero-stat__top">
                    <span className="badge-num">{String(i + 1).padStart(2, '0')}</span>
                    <span className="hero-stat__plus"><Plus size={15} /></span>
                  </div>
                  <strong><Counter value={s.value} suffix={s.suffix} /></strong>
                  <p>{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function LogoPanel() {
  return (
    <section className="band band--white logo-panel">
      <div className="container">
        <Reveal>
          <h2>A university that moves <em>Jharkhand forward.</em></h2>
          <p>Recognised and aligned with the councils that shape higher education across India.</p>
        </Reveal>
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
      </div>
    </section>
  )
}

function Why() {
  const features = [
    { n: '01', title: 'Future-ready academics', text: 'From AI and cyber security to pharmacy, dental and nursing — 16 faculties built for the careers of tomorrow.', tone: 'mint', icon: <Sparkles size={17} /> },
    { n: '02', title: 'Learning by doing', text: 'Modern laboratories, a stocked library and a Wi-Fi campus where curiosity turns into capability.', tone: 'lav', icon: <GraduationCap size={17} /> },
    { n: '03', title: 'Opportunity for all', text: 'Affordable education, merit scholarships, fee waivers and support for the socially disadvantaged.', tone: 'yellow', icon: <Plus size={17} /> },
    { n: '04', title: 'A community that cares', text: 'Values-led education rooted in love, empathy, discipline and respect — nurturing global citizens.', tone: 'dark', icon: <Quote size={17} /> },
  ]
  return (
    <section className="band band--white section">
      <div className="container">
        <SectionHead
          eyebrow="The BDSU difference"
          title={<span className="split-title"><span className="grey">More Than Learning.</span><br /><em>A Step Toward Your Future.</em></span>}
          copy="Great learning should fit life, support goals and help you make meaningful progress. BDSU brings academics, research, healthcare and community together in one place."
          aside={<Link to="/about" className="btn btn--outline">Learn more <ArrowUpRight size={15} /></Link>}
        />
        <div className="why-grid">
          {features.map((f, i) => (
            <Reveal key={f.n} delay={i * 60} className={`feature-box feature-box--${f.tone}`}>
              <div className="feature-box__inner">
                <div className="feature-box__top">
                  <span className="badge-num">{f.n}</span>
                  <span className="feature-box__arrow"><ArrowUpRight size={15} /></span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
          <Reveal className="feature-image" delay={80}>
            <img src="/assets/campus-ground.jpg" alt="Green campus at BDSU Garhwa" loading="lazy" />
            <span className="feature-image__cap">Campus · Garhwa, Jharkhand</span>
            <div className="tilt-card">
              <img src="/assets/event-1.jpg" alt="Campus celebration" loading="lazy" />
              <span>Vishwakarma Puja ’26</span>
            </div>
          </Reveal>
          <Reveal className="feature-box feature-box--dark feature-box__wide" delay={140}>
            <div className="feature-box__inner">
              <div className="feature-box__top">
                <span className="badge-num" style={{ background: '#fff', color: 'var(--ink)' }}>✦</span>
                <span className="feature-box__arrow"><ArrowUpRight size={15} /></span>
              </div>
              <h3>Recognised. Respected. Ready for the world.</h3>
              <p>Aligned with UGC, AICTE, PCI, DCI, NCH, BCI, NCTE and NMC — a degree that carries weight across India.</p>
            </div>
          </Reveal>
          <Reveal className="feature-box feature-box--wide" delay={200}>
            <div className="feature-box__inner" style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 18, minHeight: 160 }}>
              <span className="feature-box__arrow" style={{ width: 44, height: 44 }}><Quote size={18} /></span>
              <div>
                <h3 style={{ marginTop: 0 }}>“Education is for improving the lives of others.”</h3>
                <p style={{ marginTop: 8 }}>— Dinesh Prasad Singh, Chancellor</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Faculties() {
  const picks = [
    { id: 'pharmacy', tone: 'mint' },
    { id: 'engineering', tone: 'lav' },
    { id: 'it', tone: 'yellow' },
    { id: 'science', tone: 'sky' },
    { id: 'law', tone: 'mint' },
    { id: 'nursing', tone: 'lav' },
    { id: 'dental', tone: 'yellow' },
    { id: 'management', tone: 'sky' },
  ]
  return (
    <section className="section">
      <div className="container">
        <SectionHead
          eyebrow="Find your direction"
          title={<span className="split-title"><span className="grey">Discover</span><br /><em>What You Can Become.</em></span>}
          copy="From creative thinking to technical expertise and compassionate care, explore paths that match your interests and ambitions."
          aside={<Link to="/academics" className="btn btn--dark">Explore all faculties <ArrowUpRight size={15} /></Link>}
        />
        <div className="fac-grid">
          {picks.map(({ id, tone }, i) => {
            const f = FACULTIES.find((x) => x.id === id)!
            return (
              <Reveal key={id} delay={i * 50}>
                <Link to={`/academics?faculty=${id}`} className={`fac-card fac-card--${tone}`} style={{ height: '100%' }}>
                  <span className="fac-card__badge badge-num">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{f.name.replace('Faculty of ', '')}</h3>
                  <p>{f.blurb}</p>
                  <span className="link-arrow">Explore faculty <ArrowUpRight size={13} /></span>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Programs() {
  return (
    <section className="band band--white section">
      <div className="container">
        <SectionHead
          eyebrow="Handpicked for you"
          title={<span className="split-title">Skills <em>Worth Investing In.</em></span>}
          copy="Thoughtfully designed programmes that help you move from curiosity to capability, with 70+ options across 16 faculties."
          aside={<Link to="/academics" className="btn btn--outline">View all programmes <ArrowUpRight size={15} /></Link>}
        />
        <div className="prog-grid">
          {FEATURED.map((f, i) => {
            const p = PROGRAMS.find((x) => x.name === f.name)
            const fac = FACULTIES.find((x) => x.id === p?.faculty)
            return (
              <Reveal key={f.name} delay={i * 50}>
                <Link to={`/academics?programme=${encodeURIComponent(f.name)}`} className="prog-card">
                  <div className={`prog-card__media prog-card__media--${f.tone}`}>
                    <span className="pill pill--white prog-card__level">{p?.level ?? 'UG'}</span>
                    <b>{f.code}</b>
                  </div>
                  <div className="prog-card__body">
                    <h3>{f.name}</h3>
                    <p>{f.blurb}</p>
                    <div className="prog-card__meta">
                      <span>{p?.duration}</span>
                      <span>{fac?.short}</span>
                      <span className="prog-card__arrow"><ArrowUpRight size={14} /></span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Chancellor() {
  const chancellor = LEADERSHIP[0]
  return (
    <section className="band band--soft section">
      <div className="container">
        <div className="chancellor">
          <Reveal>
            <div className="chancellor__photo">
              <img src="/assets/chancellor.jpg" alt="Chancellor Dinesh Prasad Singh" loading="lazy" />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div>
              <span className="eyebrow">Chancellor’s Desk</span>
              <blockquote style={{ marginTop: 16 }}>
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
                <Link to="/about" className="btn btn--outline btn--sm" style={{ marginLeft: 'auto' }}>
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

function BigType() {
  return (
    <section className="bigtype">
      <div className="container">
        <Reveal>
          <span className="eyebrow" style={{ marginBottom: 14 }}>Life at BDSU</span>
          <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.4rem)' }}>A campus that <em>feels like home.</em></h2>
        </Reveal>
        <div className="bigtype__word" aria-hidden="true">garhwa</div>
        <div className="bigtype__collage">
          <div className="collage-card collage-card--1">
            <img src="/assets/event-1.jpg" alt="Vishwakarma Puja celebration" loading="lazy" />
            <span>Festivals & culture</span>
          </div>
          <div className="collage-card collage-card--2">
            <img src="/assets/event-3.jpg" alt="Plantation drive at BDSU" loading="lazy" />
            <span>5,000+ saplings planted</span>
          </div>
          <div className="collage-ui">
            <small>Admissions 2026–27</small>
            <h4>Campus life at BDSU Garhwa</h4>
            <div className="bar"><i /></div>
            <b>70+ programmes · 16 faculties</b>
          </div>
          <div className="collage-sticker">✦</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 18 }}>
          <Link to="/campus" className="btn btn--outline">Explore campus life <ArrowUpRight size={15} /></Link>
        </div>
      </div>
    </section>
  )
}

function NoticesAndNews() {
  const [tab, setTab] = useState<'notices' | 'news'>('notices')
  return (
    <section className="band band--white section">
      <div className="container">
        <div className="section-head">
          <Reveal className="section-head__copy">
            <span className="eyebrow">Notice & News</span>
            <h2 style={{ marginTop: 14 }}>Popular events <em>& notices.</em></h2>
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
              {NOTICES.slice(0, 7).map((n) => (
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

function Testimonials() {
  const [i, setI] = useState(0)
  const t = TESTIMONIALS[i]
  const go = (d: number) => setI((p) => (p + d + TESTIMONIALS.length) % TESTIMONIALS.length)
  return (
    <section className="band band--soft section">
      <div className="container">
        <div className="testimonials">
          <Reveal>
            <div>
              <span className="eyebrow">Student voices</span>
              <h2 style={{ marginTop: 14 }}>What our students <em>have to say.</em></h2>
              <p style={{ marginTop: 16, maxWidth: '42ch' }}>
                Real words from the people who study, live and grow at BDSU Garhwa.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 22, fontSize: '0.74rem', color: 'var(--muted)', fontWeight: 600 }}>
                <Quote size={15} style={{ color: 'var(--orange)' }} /> {String(i + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="testimonial__card">
              <p className="testimonial__quote">“{t.quote}”</p>
              <div className="testimonial__foot">
                <div className="testimonial__person">
                  <span className="testimonial__avatar">{t.name[0]}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <small>{t.role}</small>
                  </div>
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

function Cta() {
  return (
    <section className="section section--tight">
      <div className="container">
        <Reveal>
          <div className="cta-wrap">
            <div className="cta-card">
              <span className="eyebrow">Your next chapter</span>
              <h2>Your future won’t <em>build itself.</em></h2>
              <p>
                Admissions are open for 2026–27. Download the prospectus, talk to our team, or walk into our Garhwa campus —
                we would love to meet you.
              </p>
              <div className="cta-card__actions">
                <Link to="/admissions" className="btn btn--dark">Start your application <ArrowUpRight size={15} /></Link>
                <a href={UNIVERSITY.prospectus} target="_blank" rel="noreferrer" className="btn btn--outline">
                  Download prospectus
                </a>
              </div>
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
      <LogoPanel />
      <Why />
      <Faculties />
      <Programs />
      <Chancellor />
      <BigType />
      <Marquee items={['Admissions Open 2026–27', '16 Faculties', '70+ Programmes', 'Merit Scholarships', 'UGC · AICTE · PCI · DCI', 'Garhwa, Jharkhand']} className="band-marquee" />
      <NoticesAndNews />
      <Testimonials />
      <Cta />
    </>
  )
}
