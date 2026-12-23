import { useState } from 'react'
import { Link } from 'react-router-dom'
import { X, BookOpen, Wifi, Home, Trophy, Utensils, HeartPulse, Users, Bus, Dumbbell, Stethoscope, Music, Check } from 'lucide-react'
import { GALLERY } from '../data/site'
import { INFRASTRUCTURE, PLACEMENT_MODULES, RECRUITER_LOGOS } from '../data/prospectus'
import { Reveal, SectionHead } from '../components/ui'

const FACILITIES = [
  { Icon: BookOpen, title: 'Library', text: 'A growing collection of books, journals and digital resources for every faculty.' },
  { Icon: Wifi, title: 'Wi-Fi Campus', text: 'Connected learning spaces so students and faculty can work from anywhere on campus.' },
  { Icon: Home, title: 'Hostels', text: 'Separate boys’ and girls’ hostels with resident accommodation and study spaces.' },
  { Icon: Trophy, title: 'Sports & Fitness', text: 'Outdoor and indoor sports facilities — playground, games and fitness activity.' },
  { Icon: Utensils, title: 'Canteen', text: 'Affordable, hygienic meals and a place to unwind between classes.' },
  { Icon: HeartPulse, title: 'Health Facilities', text: 'On-campus medical support and access to hospital facilities for students.' },
  { Icon: Users, title: 'NCC & NSS', text: 'National Cadet Corps and National Service Scheme for service and leadership.' },
  { Icon: Dumbbell, title: 'Yoga Centre', text: 'Regular yoga sessions and wellness activities for a balanced student life.' },
  { Icon: Stethoscope, title: 'Medical Assistance', text: 'Health check-ups, first aid and referral support as needed.' },
  { Icon: Music, title: 'Arts & Clubs', text: 'Cultural festivals, clubs and competitions that build confidence and community.' },
  { Icon: Bus, title: 'Transport', text: 'Convenient access from Garhwa town and nearby areas.' },
  { Icon: Users, title: 'Guest House', text: 'University guest house for visiting faculty and families.' },
]

export default function Campus() {
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null)
  return (
    <>
      <section className="page-hero">
        <div className="hero__glow hero__glow--mint" />
        <div className="container">
          <div className="page-hero__inner">
            <Reveal>
              <div className="page-hero__crumb"><Link to="/">Home</Link> / Campus</div>
              <span className="eyebrow" style={{ marginTop: 18 }}>Campus Life</span>
              <h1>Grow, belong, <em>thrive.</em></h1>
              <p className="lead">
                Experience a dynamic and fulfilling student life at BDSU — where you grow academically, socially and
                personally, surrounded by green spaces and a supportive community.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 26 }}>
                <Link to="/admissions" className="btn btn--dark">Visit & apply <span aria-hidden>→</span></Link>
                <Link to="/contact" className="btn btn--ghost">Plan a campus visit</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <SectionHead
            eyebrow="Photo Gallery"
            title={<>Moments from <em>campus.</em></>}
            copy="Festivals, plantation drives, competitions, scholarship tests — and the everyday life of our university."
          />
          <div className="gallery-grid">
            {GALLERY.map((g, i) => (
              <Reveal key={g.src + i} delay={Math.min(i * 50, 250)} className={`gallery-item ${g.tall ? 'gallery-item--tall' : ''}`}>
                <button
                  className="gallery-item"
                  style={{ width: '100%', height: '100%' }}
                  onClick={() => setLightbox(g)}
                  aria-label={`View ${g.caption}`}
                >
                  <img src={g.src} alt={g.caption} loading="lazy" />
                  <span className="gallery-item__cap">{g.caption}</span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Facilities"
            title={<>Everything you need to <em>do your best work.</em></>}
            copy="Academic, residential and wellbeing facilities designed around student life."
          />
          <div className="facility-grid">
            {FACILITIES.map((f, i) => (
              <Reveal key={f.title} delay={Math.min(i * 40, 200)}>
                <div className="facility-card" style={{ height: '100%' }}>
                  <span className="facility-card__icon"><f.Icon size={19} /></span>
                  <strong>{f.title}</strong>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="docs-grid">
            <Reveal className="docs-card">
              <span className="eyebrow">Student Support</span>
              <h3 style={{ marginTop: 14 }}>Anti-Ragging Cell & Grievance Redressal</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 16 }}>
                A safe, respectful campus is non-negotiable. The university runs an Anti-Ragging Cell, an Internal Complaint
                Committee, a Student Grievance Redressal Committee and dedicated cells for equal opportunity and
                differently-abled students.
              </p>
              <Link to="/contact" className="link-arrow">Reach the help desk →</Link>
            </Reveal>
            <Reveal className="docs-card" delay={100}>
              <span className="eyebrow">Training & Placement</span>
              <h3 style={{ marginTop: 14 }}>Careers begin before graduation</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: 16 }}>
                The Training & Placement Cell, Counselling & Guidance Cell and incubation centre help students build
                interview skills, find internships and explore entrepreneurship.
              </p>
              <Link to="/academics" className="link-arrow">Explore programmes →</Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHead
            eyebrow="Prospectus · Campus at a glance"
            title={<>Infrastructure & <em>facilities.</em></>}
            copy="A green, connected campus with the facilities students need for academic and personal growth."
          />
          <div className="mini-feature-grid">
            {INFRASTRUCTURE.map((f, i) => (
              <Reveal key={f.name} delay={Math.min(i * 40, 200)}>
                <div className={`college-card college-card--${f.tone}`} style={{ minHeight: 150, padding: 22, height: '100%' }}>
                  <h3 style={{ fontSize: '1.05rem' }}>{f.name}</h3>
                  <p style={{ fontSize: '0.78rem' }}>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <SectionHead
            eyebrow="Training & placement"
            title={<>A cutting-edge <em>learning ecosystem.</em></>}
            copy="The Training & Placement Cell builds employability skills from the first year, with modules that prepare students for interviews and industry."
          />
          <div className="pros-two">
            <Reveal>
              <div className="msg-card">
                <span className="pill pill--mint" style={{ alignSelf: 'flex-start' }}>Training modules delivered</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {PLACEMENT_MODULES.map((m) => (
                    <span key={m} className="pill pill--white"><Check size={12} /> {m}</span>
                  ))}
                </div>
                <p style={{ marginTop: 8 }}>
                  Alongside the placement cell, the university runs a Counselling & Guidance Cell and an incubation centre
                  for entrepreneurship, helping students explore careers and build ventures.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="msg-card">
                <span className="eyebrow">Industry connections</span>
                <h3 style={{ fontSize: '1.4rem' }}>Recruiters & partners</h3>
                <p>Students benefit from internships, industry visits and placement drives with leading companies.</p>
                <div className="recruiter-row">
                  {RECRUITER_LOGOS.map((r) => (
                    <span key={r} className="recruiter-chip">{r}</span>
                  ))}
                </div>
                <div style={{ marginTop: 'auto', paddingTop: 16 }}>
                  <Link to="/contact" className="btn btn--outline btn--sm">Contact placement cell</Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" onClick={(e) => e.target === e.currentTarget && setLightbox(null)}>
          <button className="lightbox__close" onClick={() => setLightbox(null)} aria-label="Close image"><X size={19} /></button>
          <img src={lightbox.src} alt={lightbox.caption} />
          <p>{lightbox.caption}</p>
        </div>
      )}
    </>
  )
}
