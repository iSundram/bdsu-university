import { useEffect, useState } from 'react'
import '../styles/loader.css'

type Phase = 'enter' | 'exit' | 'done'

export default function Loader() {
  const [phase, setPhase] = useState<Phase>('enter')

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const drawTime = reduce ? 300 : 1900
    const exitTime = reduce ? 500 : 2650

    document.documentElement.classList.add('is-loading')
    document.body.style.overflow = 'hidden'

    const t1 = window.setTimeout(() => {
      setPhase('exit')
      document.documentElement.classList.remove('is-loading')
    }, drawTime)
    const t2 = window.setTimeout(() => {
      setPhase('done')
      document.body.style.overflow = ''
    }, exitTime)

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      document.documentElement.classList.remove('is-loading')
      document.body.style.overflow = ''
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div className={`loader ${phase === 'exit' ? 'is-exit' : ''}`} aria-hidden="true">
      <div className="loader__box">
        <img className="loader__logo" src="/assets/logo.png" alt="" />
        <svg className="loader__svg" viewBox="0 0 360 124" fill="none" preserveAspectRatio="none">
          <defs>
            <linearGradient id="loaderGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff5a2b" />
              <stop offset="0.28" stopColor="#f5b93a" />
              <stop offset="0.5" stopColor="#bfe9d2" />
              <stop offset="0.72" stopColor="#cfcbfa" />
              <stop offset="0.9" stopColor="#cfe4f4" />
              <stop offset="1" stopColor="#ff5a2b" />
            </linearGradient>
            <filter id="loaderGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            className="loader__path"
            d="M 180 2 H 330 A 28 28 0 0 1 358 30 V 94 A 28 28 0 0 1 330 122 H 30 A 28 28 0 0 1 2 94 V 30 A 28 28 0 0 1 30 2 H 180"
            pathLength={1}
            stroke="url(#loaderGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter="url(#loaderGlow)"
          />
        </svg>
      </div>
    </div>
  )
}
