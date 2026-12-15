import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { hasAiKey, useSettings } from '../lib/settings'
import { useT } from '../i18n'
import type { Dict } from '../i18n'
import Icon from '../components/Icon'

interface GameCard {
  id: keyof Dict['home']['games']
  title: string
  art: string
  color: string
  path?: string
}

const GAMES: GameCard[] = [
  { id: 'islandHopping', title: 'Island Hopping', art: '/brand/game-island-hopping.webp', color: 'var(--ocean)', path: '/game/island-hopping' },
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
              <h2>{g.title}</h2>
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
