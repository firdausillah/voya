import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import Icon from '../../components/Icon'
import { LevelCard, PlayersCard, TargetCard, TimerCard } from '../../components/SetupCards'
import { useT } from '../../i18n'
import { hasAiKey, useSettings } from '../../lib/settings'
import { callServer, hostSession, playerSession } from './api'
import type { RoomError } from './api'
import { bankContent } from './bank'
import { loadConfig, saveConfig } from './config'
import { ErrorNotice, RoleSummary, RoleWarnings, SpecialPicker } from './parts'
import { FULL_FROM, MAX_PLAYERS, MIN_PLAYERS, suggestRoles } from './roles'
import type { HostView, Mood, RoleId, RoleSet, WolfConfig } from './types'

const SETS: RoleSet[] = ['basic', 'full', 'custom']
const MOODS: Mood[] = ['funny', 'mystery']

/** Banyaknya saran tema yang tampil sekaligus. */
const IDEAS_SHOWN = 5

const shuffled = (n: number) => {
  const order = [...Array(n).keys()]
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  return order
}

/** Halaman depan Werewolf: gabung dengan kode, atau jadi host. */
export default function Werewolf() {
  const tw = useT().werewolf
  const [params] = useSearchParams()
  const invited = (params.get('kode') ?? '').replace(/\D/g, '').slice(0, 4)
  const [hosting, setHosting] = useState(false)
  const host = hostSession.get()
  const player = playerSession.get()

  return (
    <div className="step">
      <div className="step-head">
        <h1 className="wolf-title"><img src="/brand/role-werewolf.webp" alt="" /> {tw.name}</h1>
        <p className="lead">{tw.lead}</p>
      </div>

      {(host || player) && (
        <div className="notice">
          <span className="notice-icon"><Icon name="refresh" /></span>
          <div>
            {host && <Link to="/game/werewolf/host">{tw.entry.resumeHost(host.code)}</Link>}
            {host && player && ' · '}
            {player && <Link to="/game/werewolf/main">{tw.entry.resumePlayer(player.code)}</Link>}
          </div>
        </div>
      )}

      {!hosting && <JoinCard initialCode={invited} />}

      {hosting ? (
        <HostSetup />
      ) : (
        <section className="card wolf-host-cta">
          <div>
            <h2><Icon name="users" /> {tw.entry.hostTitle}</h2>
            <p className="muted">{tw.entry.hostDesc}</p>
          </div>
          <button className="btn btn-secondary" onClick={() => setHosting(true)}>{tw.entry.hostButton}</button>
        </section>
      )}
    </div>
  )
}

function JoinCard({ initialCode }: { initialCode: string }) {
  const tw = useT().werewolf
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
      const res = await callServer<{ id: string; key: string }>({ action: 'join', code, name })
      playerSession.set({ code, id: res.id, key: res.key })
      navigate('/game/werewolf/main')
    } catch (err) {
      setError((err as RoomError).code)
      setBusy(false)
    }
  }

  return (
    <section className="card">
      <h2><Icon name="key" /> {tw.entry.joinTitle}</h2>
      <ErrorNotice code={error} />
      <form className="join-form" onSubmit={join}>
        <label>
          {tw.entry.code}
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
          {tw.entry.nickname}
          <input type="text" maxLength={16} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <button className="btn btn-primary btn-lg" disabled={busy || code.length !== 4 || !name.trim()}>
          {tw.entry.join} <Icon name="arrowRight" />
        </button>
      </form>
    </section>
  )
}

function HostSetup() {
  const ts = useT().werewolf.setup
  const navigate = useNavigate()
  const aiReady = hasAiKey(useSettings())
  const [config, setConfig] = useState<WolfConfig>(loadConfig)
  const [theme, setTheme] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const set = (patch: Partial<WolfConfig>) => setConfig((c) => ({ ...c, ...patch }))

  useEffect(() => saveConfig(config), [config])

  const tooFew = config.players < FULL_FROM
  const activeSet = config.set === 'full' && tooFew ? 'basic' : config.set
  const roles = suggestRoles(config.players, config.set, config.specials)
  const toggle = (id: RoleId) =>
    set({ specials: config.specials.includes(id) ? config.specials.filter((r) => r !== id) : [...config.specials, id] })

  const create = async () => {
    setBusy(true)
    setError('')
    try {
      const res = await callServer<{ key: string; view: HostView }>({
        action: 'create',
        config: { target: config.target, level: config.level, max: config.players, reveal: config.reveal },
        content: bankContent(config.target, config.mood),
      })
      hostSession.set({ code: res.view.code, hostKey: res.key, theme: theme.trim(), wantsAi: aiReady })
      navigate('/game/werewolf/host')
    } catch (err) {
      setError((err as RoomError).code)
      setBusy(false)
    }
  }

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
      <section className="card">
        <h2><Icon name="box" /> {ts.set}</h2>
        <div className="choice-grid">
          {SETS.map((id) => {
            const locked = id === 'full' && tooFew
            return (
              <button
                key={id}
                className={`choice ${activeSet === id ? 'active' : ''}`}
                disabled={locked}
                onClick={() => set({ set: id })}
              >
                <strong>{ts.sets[id].label}</strong>
                <small>{locked ? ts.fullLocked(FULL_FROM) : ts.sets[id].desc}</small>
              </button>
            )
          })}
        </div>
        {activeSet === 'custom' && (
          <div className="custom-roles">
            <p className="muted small">{ts.customDesc}</p>
            <SpecialPicker has={(id) => config.specials.includes(id)} onToggle={toggle} />
          </div>
        )}
        <p className="muted small">{ts.preview(config.players)}</p>
        <RoleSummary roles={roles} />
        {activeSet === 'custom' && <RoleWarnings roles={roles} players={config.players} />}
      </section>
      <section className="card">
        <h2><Icon name="scroll" /> {ts.mood}</h2>
        <div className="choice-grid choice-grid-2">
          {MOODS.map((id) => (
            <button key={id} className={`choice ${config.mood === id ? 'active' : ''}`} onClick={() => set({ mood: id })}>
              <strong>{ts.moods[id].label}</strong>
              <small>{ts.moods[id].desc}</small>
            </button>
          ))}
        </div>
      </section>
      <TargetCard value={config.target} onChange={(target) => set({ target })} />
      <LevelCard value={config.level} onChange={(level) => set({ level })} />
      <TimerCard title={ts.timer} timerOn={config.timerOn} timerMinutes={config.timerMinutes} onChange={set} />
      <section className="card">
        <h2><Icon name="eye" /> {ts.reveal}</h2>
        <label className="switch-row">
          <span className={`switch ${config.reveal ? 'on' : ''}`}>
            <input type="checkbox" checked={config.reveal} onChange={(e) => set({ reveal: e.target.checked })} />
            <span className="knob" />
          </span>
          <span>{config.reveal ? ts.revealOn : ts.revealOff}</span>
        </label>
      </section>
      <section className="card">
        <h2><Icon name="sparkle" /> {ts.theme}</h2>
        <p className="muted small">{aiReady ? ts.themeDesc : ts.needAi}</p>
        <ThemeIdeas key={config.mood} ideas={ts.themes[config.mood]} value={theme} disabled={!aiReady} onPick={setTheme} />
        <input
          className="dock-topic"
          type="text"
          disabled={!aiReady}
          value={aiReady ? theme : ''}
          maxLength={120}
          placeholder={ts.placeholder}
          aria-label={ts.theme}
          onChange={(e) => setTheme(e.target.value)}
        />
      </section>
      <ErrorNotice code={error} />
      <div className="step-actions">
        <button className="btn btn-primary btn-lg" disabled={busy} onClick={create}>
          {ts.create} <Icon name="arrowRight" />
        </button>
      </div>
    </>
  )
}

/** Saran tema siap klik; dadu menggilir semua tema dulu sebelum ada yang terulang. */
function ThemeIdeas(props: { ideas: string[]; value: string; disabled: boolean; onPick: (theme: string) => void }) {
  const { ideas, value, disabled, onPick } = props
  const ts = useT().werewolf.setup
  const [order] = useState(() => shuffled(ideas.length))
  const [start, setStart] = useState(0)
  const shown = Array.from({ length: IDEAS_SHOWN }, (_, i) => ideas[order[(start + i) % order.length]])

  return (
    <div className="chips theme-ideas">
      {shown.map((idea) => (
        <button
          key={idea}
          className={`chip ${!disabled && value === idea ? 'active' : ''}`}
          aria-pressed={!disabled && value === idea}
          disabled={disabled}
          onClick={() => onPick(idea)}
        >
          {idea}
        </button>
      ))}
      <button
        className="btn btn-ghost btn-sm"
        disabled={disabled}
        onClick={() => setStart((start + IDEAS_SHOWN) % order.length)}
      >
        <Icon name="dice" /> {ts.moreThemes}
      </button>
    </div>
  )
}
