import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../../components/Icon'
import LoadingScreen from '../../components/LoadingScreen'
import { LevelCard, PlayersCard, TargetCard } from '../../components/SetupCards'
import { useT } from '../../i18n'
import { hasAiKey, useSettings } from '../../lib/settings'
import { RoomError } from '../werewolf/api'
import { call, hostSession, playerSession } from './api'
import { ErrorNotice } from './parts'
import { MAX_PLAYERS, MIN_PLAYERS } from './types'
import type { HostView, StowConfig, WordPair } from './types'
import { bankForRoom, generatePairs, wordMemory } from './words'

const CONFIG_KEY = 'voya:stowaway:config'
const DEFAULT_CONFIG: StowConfig = { target: 'en', level: 'beginner', players: 8, minutes: 2 }
const MINUTE_CHIPS = [1, 2, 3, 5]

function loadConfig(): StowConfig {
  try {
    const c: StowConfig = { ...DEFAULT_CONFIG, ...JSON.parse(localStorage.getItem(CONFIG_KEY) ?? '{}') }
    return { ...c, players: Math.min(MAX_PLAYERS, Math.max(MIN_PLAYERS, c.players)) }
  } catch {
    return DEFAULT_CONFIG
  }
}

/** Halaman depan: gabung dengan kode, atau jadi moderator. */
export default function Stowaway() {
  const ts = useT().stowaway
  const [params] = useSearchParams()
  const invited = (params.get('kode') ?? '').replace(/\D/g, '').slice(0, 4)
  const [hosting, setHosting] = useState(false)
  const host = hostSession.get()
  const player = playerSession.get()

  return (
    <div className="step">
      <div className="step-head">
        <img className="dock-head-art" src="/brand/game-stowaway.webp" alt="" />
        <h1>{ts.name}</h1>
        <p className="lead">{ts.lead}</p>
      </div>

      {(host || player) && (
        <div className="notice">
          <span className="notice-icon"><Icon name="refresh" /></span>
          <div>
            {host && <Link to="/game/penumpang-gelap/host">{ts.entry.resumeHost(host.code)}</Link>}
            {host && player && ' · '}
            {player && <Link to="/game/penumpang-gelap/main">{ts.entry.resumePlayer(player.code)}</Link>}
          </div>
        </div>
      )}

      {hosting ? (
        <HostSetup />
      ) : (
        <>
          <JoinCard initialCode={invited} />
          <section className="card wolf-host-cta">
            <div>
              <h2><Icon name="users" /> {ts.entry.hostTitle}</h2>
              <p className="muted">{ts.entry.hostDesc}</p>
            </div>
            <button className="btn btn-secondary" onClick={() => setHosting(true)}>{ts.entry.hostButton}</button>
          </section>
          <ol className="how-to">
            {ts.howTo.map((line, i) => (
              <li key={line}><span className="step-num">{i + 1}</span> <span>{line}</span></li>
            ))}
          </ol>
        </>
      )}
    </div>
  )
}

function JoinCard({ initialCode }: { initialCode: string }) {
  const te = useT().stowaway.entry
  const navigate = useNavigate()
  const [code, setCode] = useState(initialCode)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const join = async (e: FormEvent) => {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const res = await call<{ id: string; key: string }>({ action: 'join', code, name })
      playerSession.set({ code, id: res.id, key: res.key })
      navigate('/game/penumpang-gelap/main')
    } catch (err) {
      setError((err as RoomError).code)
      setBusy(false)
    }
  }

  return (
    <section className="card">
      <h2><Icon name="key" /> {te.joinTitle}</h2>
      <ErrorNotice code={error} />
      <form className="join-form" onSubmit={join}>
        <label>
          {te.code}
          <input
            className="code-input"
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="1234"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
          />
        </label>
        <label>
          {te.nickname}
          <input type="text" maxLength={16} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button className="btn btn-primary btn-lg" disabled={busy || code.length !== 4 || !name.trim()}>
          {te.join} <Icon name="arrowRight" />
        </button>
      </form>
    </section>
  )
}

function HostSetup() {
  const t = useT()
  const ts = t.stowaway.setup
  const navigate = useNavigate()
  const aiReady = hasAiKey(useSettings())
  const [config, setConfig] = useState<StowConfig>(loadConfig)
  const [topic, setTopic] = useState('')
  const [seen, setSeen] = useState(() => wordMemory.load().length)
  const [error, setError] = useState('')
  const [aiError, setAiError] = useState('')
  const [busy, setBusy] = useState(false)
  const [writing, setWriting] = useState(false)
  const set = (patch: Partial<StowConfig>) => setConfig((c) => ({ ...c, ...patch }))

  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config))
  }, [config])

  const create = async (useAi: boolean) => {
    setBusy(true)
    setError('')
    setAiError('')
    try {
      let pairs: WordPair[]
      if (useAi) {
        setWriting(true)
        pairs = await generatePairs(config, topic.trim())
      } else {
        pairs = bankForRoom(config)
      }
      const res = await call<{ key: string; view: HostView }>({
        action: 'create',
        config: { target: config.target, level: config.level, max: config.players, minutes: config.minutes },
        pairs,
      })
      hostSession.set({ code: res.view.code, hostKey: res.key })
      navigate('/game/penumpang-gelap/host')
    } catch (err) {
      if (err instanceof RoomError) setError(err.code)
      else setAiError((err as Error).message)
      setWriting(false)
      setBusy(false)
    }
  }

  const reset = () => {
    if (!window.confirm(ts.memoryConfirm)) return
    wordMemory.reset()
    setSeen(0)
  }

  if (writing) return <LoadingScreen lines={t.stowaway.loading} label={topic.trim()} />

  return (
    <>
      <PlayersCard
        title={ts.players}
        desc={ts.playersDesc}
        min={MIN_PLAYERS}
        max={MAX_PLAYERS}
        value={config.players}
        onChange={(players) => set({ players })}
      />
      <TargetCard value={config.target} onChange={(target) => set({ target })} />
      <LevelCard value={config.level} onChange={(level) => set({ level })} />
      <section className="card">
        <h2><Icon name="timer" /> {ts.minutes}</h2>
        <div className="chips">
          {MINUTE_CHIPS.map((m) => (
            <button key={m} className={`chip ${config.minutes === m ? 'active' : ''}`} onClick={() => set({ minutes: m })}>
              {t.island.setup.minutes(m)}
            </button>
          ))}
        </div>
      </section>
      <section className="card">
        <h2><Icon name="sparkle" /> {ts.topic}</h2>
        <p className="muted small">{aiReady ? ts.topicDesc : ts.needAi}</p>
        <input
          className="dock-topic"
          type="text"
          disabled={!aiReady}
          value={aiReady ? topic : ''}
          maxLength={120}
          placeholder={ts.placeholder[config.target]}
          aria-label={ts.topic}
          onChange={(e) => setTopic(e.target.value)}
        />
      </section>
      <section className="card">
        <h2><Icon name="scroll" /> {ts.memory}</h2>
        <p className="muted small" aria-live="polite">{seen ? ts.memoryCount(seen) : ts.memoryEmpty}</p>
        <button className="btn btn-ghost btn-sm" onClick={reset} disabled={!seen}>
          <Icon name="trash" /> {ts.memoryReset}
        </button>
      </section>
      <ErrorNotice code={error} />
      {aiError && (
        <div className="notice error" role="alert">
          <span className="notice-icon"><Icon name="warning" /></span>
          <div><strong>{aiError}</strong></div>
        </div>
      )}
      <div className="step-actions">
        {aiReady && (
          <button className="btn btn-secondary" disabled={busy} onClick={() => create(false)}>
            <Icon name="box" /> {ts.startBank}
          </button>
        )}
        <button className="btn btn-primary btn-lg" disabled={busy} onClick={() => create(aiReady)}>
          {aiReady ? ts.startAi : ts.start} <Icon name="arrowRight" />
        </button>
      </div>
    </>
  )
}
