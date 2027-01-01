import { useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { hasAiKey, useSettings } from '../lib/settings'
import { useT } from '../i18n'
import type { Dict } from '../i18n'
import Icon from '../components/Icon'
import { callServer } from '../games/werewolf/api'
import type { RoomError } from '../games/werewolf/api'

/** Satu layar untuk semua, atau setiap pemain memakai HP-nya sendiri. */
type Device = 'shared' | 'phones'

interface GameCard {
  id: keyof Dict['home']['games']
  /** Nama tetap, atau diambil dari kamus kalau namanya diterjemahkan. */
  title: string | ((t: Dict) => string)
  art: string
  device: Device
  color: string
  path?: string
}

const GAMES: GameCard[] = [
  { id: 'werewolf', title: 'Werewolf', art: '/brand/game-werewolf.webp', device: 'phones', color: 'var(--turquoise)', path: '/game/werewolf' },
  { id: 'dermaga', title: (t) => t.dermaga.name, art: '/brand/game-dermaga.webp', device: 'shared', color: 'var(--sun)', path: '/game/dermaga' },
  { id: 'stowaway', title: (t) => t.stowaway.name, art: '/brand/game-stowaway.webp', device: 'phones', color: 'var(--ocean)', path: '/game/penumpang-gelap' },
  { id: 'islandHopping', title: 'Island Hopping', art: '/brand/game-island-hopping.webp', device: 'shared', color: 'var(--ocean)', path: '/game/island-hopping' },
  { id: 'hotSeat', title: 'Hot Seat', art: '/brand/game-hot-seat.webp', device: 'shared', color: 'var(--coral)', path: '/game/hot-seat' },
  { id: 'truthDare', title: 'Truth or Dare', art: '/brand/game-truth-dare.webp', device: 'shared', color: 'var(--turquoise)', path: '/game/truth-or-dare' },
  { id: 'changeCourse', title: (t) => t.changeCourse.name, art: '/brand/game-change-course.webp', device: 'shared', color: 'var(--coral)', path: '/game/change-course' },
  { id: 'describeIt', title: 'Describe It', art: '/brand/game-describe-it.webp', device: 'shared', color: 'var(--sun)' },
  { id: 'wouldYouRather', title: 'Would You Rather', art: '/brand/game-would-you-rather.webp', device: 'shared', color: 'var(--turquoise)' },
]

const FILTERS = ['all', 'shared', 'phones'] as const

/** Game yang memakai kode ruang. Tiap game menyimpan ruangnya sendiri, jadi kodenya dicari di semuanya. */
const ROOM_GAMES = [
  { path: '/game/werewolf', api: '/api/werewolf', name: () => 'Werewolf' },
  { path: '/game/penumpang-gelap', api: '/api/stowaway', name: (t: Dict) => t.stowaway.name },
]

export default function Home() {
  const settings = useSettings()
  const t = useT()
  const navigate = useNavigate()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all')
  const [code, setCode] = useState('')
  const [joinError, setJoinError] = useState('')
  const [searching, setSearching] = useState(false)
  /** Kode yang kebetulan sama di dua game: pemain memilih sendiri. */
  const [matches, setMatches] = useState<typeof ROOM_GAMES>([])

  const join = async (e: FormEvent) => {
    e.preventDefault()
    if (code.length !== 4 || searching) return
    setSearching(true)
    setJoinError('')
    setMatches([])
    const errors: string[] = []
    const checked = await Promise.all(
      ROOM_GAMES.map((g) =>
        callServer({ action: 'view', code }, g.api).then(
          () => g,
          (err: RoomError) => void errors.push(err.code),
        ),
      ),
    )
    const found = checked.filter((g) => g !== undefined)
    setSearching(false)
    if (found.length === 1) navigate(`${found[0].path}?kode=${code}`)
    else if (found.length) setMatches(found)
    else setJoinError(errors.find((c) => c !== 'roomNotFound') ?? 'roomNotFound')
  }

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

      <form className="join-strip" onSubmit={join}>
        <strong>{t.home.joinTitle}</strong>
        <input
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={4}
          placeholder="1234"
          aria-label={t.home.joinLabel}
          value={code}
          onChange={(e) => {
            setCode(e.target.value.replace(/\D/g, ''))
            setJoinError('')
            setMatches([])
          }}
        />
        <button className="btn btn-primary" disabled={code.length !== 4 || searching}>
          {t.home.joinButton} <Icon name="arrowRight" />
        </button>
        {joinError && <p className="error-text join-note" role="alert">{t.werewolf.errors[joinError] ?? t.werewolf.errors.server}</p>}
        {matches.length > 0 && (
          <p className="join-note" role="status">
            {t.home.joinWhich}{' '}
            {matches.map((g) => (
              <Link key={g.path} className="btn btn-sm" to={`${g.path}?kode=${code}`}>{g.name(t)}</Link>
            ))}
          </p>
        )}
      </form>

      <div className="section-head">
        <img className="section-mascot" src="/brand/mascot-cheer.webp" width={898} height={1044} alt="" />
        <div>
          <h2>{t.home.gamesTitle}</h2>
          <p className="muted">{t.home.gamesLead}</p>
        </div>
      </div>

      <div className="chips game-filter">
        {FILTERS.map((f) => (
          <button key={f} className={`chip ${filter === f ? 'active' : ''}`} aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {t.home.filters[f]}
          </button>
        ))}
      </div>

      <div className="game-grid">
        {GAMES.filter((g) => filter === 'all' || g.device === filter).map((g) => {
          const body = (
            <>
              <div className="game-art-wrap">
                <img className="game-art" src={g.art} alt="" />
              </div>
              <span className="device-tag">
                <Icon name={g.device === 'phones' ? 'users' : 'gamepad'} /> {t.home.filters[g.device]}
              </span>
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
