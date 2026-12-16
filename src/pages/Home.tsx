import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { hasAiKey, useSettings } from '../lib/settings'
import { useT } from '../i18n'
import type { Dict } from '../i18n'
import Icon from '../components/Icon'

interface GameCard {
  id: keyof Dict['home']['games']
  /** Nama tetap, atau diambil dari kamus kalau namanya diterjemahkan. */
  title: string | ((t: Dict) => string)
  art: string
  color: string
  path?: string
}

const GAMES: GameCard[] = [
  { id: 'islandHopping', title: 'Island Hopping', art: '/brand/game-island-hopping.webp', color: 'var(--ocean)', path: '/game/island-hopping' },
  { id: 'changeCourse', title: (t) => t.changeCourse.name, art: '/brand/game-change-course.webp', color: 'var(--coral)', path: '/game/change-course' },
  { id: 'describeIt', title: 'Describe It', art: '/brand/game-describe-it.webp', color: 'var(--sun)' },
  { id: 'wouldYouRather', title: 'Would You Rather', art: '/brand/game-would-you-rather.webp', color: 'var(--turquoise)' },
  { id: 'hotSeat', title: 'Hot Seat', art: '/brand/game-hot-seat.webp', color: 'var(--coral)' },
]

export default function Home() {
  const settings = useSettings()
  const t = useT()

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-text">
          <span className="eyebrow">{t.home.eyebrow}</span>
          <h1>
            Discover yourself.
            <br />
            <span className="hl">Explore together.</span>
          </h1>
          <p>{t.home.lead}</p>
        </div>
        <div className="hero-art-slot">
          <svg className="hero-blob" viewBox="0 0 400 420" aria-hidden="true">
            <g>
              <g fill="#d2eaf8">
                <circle cx="200" cy="225" r="165" />
                <circle cx="95" cy="160" r="92" />
                <circle cx="310" cy="150" r="100" />
                <circle cx="90" cy="300" r="88" />
                <circle cx="318" cy="305" r="92" />
              </g>
              <g fill="#bcdff3">
                <circle cx="215" cy="240" r="118" />
                <circle cx="140" cy="190" r="70" />
                <circle cx="290" cy="205" r="74" />
              </g>
              <ellipse cx="205" cy="398" rx="130" ry="13" fill="#b5d8ec" opacity="0.7" />
            </g>
            <g className="hero-sparks" stroke="#fbbf24" strokeWidth="9" strokeLinecap="round">
              <path d="M48 96 L30 78" />
              <path d="M72 76 L66 50" />
              <path d="M40 126 L16 122" />
            </g>
          </svg>
          <img src="/brand/mascot-wave.webp" width={896} height={1129} alt={t.home.heroAlt} />
        </div>
      </section>

      {!hasAiKey(settings) && (
        <div className="notice">
          <span className="notice-icon"><Icon name="key" /></span>
          <div>
            <strong>{t.home.keyTitle}</strong> {t.home.keyBody} <Link to="/pengaturan">{t.home.keySettings}</Link> ·{' '}
            <Link to="/panduan">{t.home.keyGuide}</Link>
          </div>
        </div>
      )}

      <div className="section-head">
        <img className="section-mascot" src="/brand/mascot-cheer.webp" width={898} height={1044} alt="" />
        <div>
          <h2>{t.home.gamesTitle}</h2>
          <p className="muted">{t.home.gamesLead}</p>
        </div>
      </div>

      <div className="game-grid">
        {GAMES.map((g) => {
          const body = (
            <>
              <div className="game-art-wrap">
                <img className="game-art" src={g.art} alt="" />
              </div>
              <h2>{typeof g.title === 'string' ? g.title : g.title(t)}</h2>
              <p>{t.home.games[g.id]}</p>
            </>
          )
          return g.path ? (
            <Link key={g.id} to={g.path} className="game-card" style={{ '--accent': g.color } as CSSProperties}>
              {body}
              <span className="btn btn-primary btn-sm">
                {t.home.start} <Icon name="arrowRight" />
              </span>
            </Link>
          ) : (
            <div key={g.id} className="game-card disabled" style={{ '--accent': g.color } as CSSProperties}>
              {body}
              <span className="badge">{t.home.soon}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
