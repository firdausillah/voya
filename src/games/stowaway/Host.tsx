import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import type { RoomError } from '../werewolf/api'
import { RoomTimer } from '../werewolf/parts'
import { call, hostSession, useStowRoom } from './api'
import type { HostSession } from './api'
import { Ending, ErrorNotice, Players, VoteResult, WordBox } from './parts'
import { MIN_PLAYERS, maxStowaways } from './types'
import type { HostView } from './types'
import { bankForRoom, wordMemory } from './words'

type Act = (action: string, data?: object) => Promise<void>
interface StageProps {
  view: HostView
  busy: boolean
  act: Act
}

export default function Host() {
  const [session] = useState(hostSession.get)
  if (!session) return <Navigate to="/game/penumpang-gelap" replace />
  return <Room session={session} />
}

/** Layar moderator. Hanya menampilkan hal yang boleh dilihat kelas, jadi aman diproyeksikan. */
function Room({ session }: { session: HostSession }) {
  const ts = useT().stowaway
  const th = ts.host
  const navigate = useNavigate()
  const auth = useMemo(() => ({ ...session, role: 'host' }), [session])
  const { view, error, clock, accept } = useStowRoom<HostView>(auth, 2500)
  const [actionError, setActionError] = useState('')
  const [busy, setBusy] = useState(false)
  const step = view?.step
  useFocusMode(view !== null && view.phase !== 'lobby')

  const act = useCallback<Act>(
    async (action, data = {}) => {
      setBusy(true)
      setActionError('')
      try {
        const res = await call<{ view: HostView }>({ ...auth, step, ...data, action })
        accept(res.view)
      } catch (err) {
        setActionError((err as RoomError).code)
      } finally {
        setBusy(false)
      }
    },
    [auth, step, accept],
  )

  // Kata baru dicatat setelah permainan selesai, karena sebelumnya server merahasiakannya.
  const wordId = view?.wordId
  useEffect(() => {
    if (wordId) wordMemory.remember(wordId)
  }, [wordId])

  const leave = () => {
    hostSession.set(null)
    navigate('/game/penumpang-gelap')
  }
  const end = async () => {
    if (!window.confirm(th.confirmEnd)) return
    await call({ ...auth, action: 'end' }).catch(() => undefined)
    leave()
  }

  if (!view || error === 'roomNotFound') {
    return (
      <div className="page center-page">
        {error ? <ErrorNotice code={error} /> : <div className="spinner" />}
        {error && <button className="btn" onClick={leave}>{ts.back}</button>}
      </div>
    )
  }

  const canRemove = view.phase === 'play' && view.time !== 'guess'
  const again = () => act('again', view.pairsLeft ? {} : { pairs: bankForRoom(view.config) })

  return (
    <div className="play wolf-host">
      <div className="play-top scene-top">
        <div className="play-theme">
          🚢 {view.code}
          {view.phase === 'play' && ` · ${ts.round(view.round)} · ${ts.times[view.time]}`}
        </div>
        <div className="wolf-tools">
          {view.phase === 'play' && (
            <button
              className="btn btn-ghost btn-sm"
              disabled={busy}
              onClick={() => window.confirm(th.confirmStop) && act('stop')}
            >
              <Icon name="flag" /> {th.stop}
            </button>
          )}
          <button className="btn btn-ghost btn-sm danger" onClick={end}><Icon name="x" /> {th.end}</button>
        </div>
      </div>

      <ErrorNotice code={actionError || error} />

      {view.phase === 'lobby' && <Lobby view={view} busy={busy} act={act} />}

      {view.phase === 'play' && (
        <>
          {view.time === 'talk' && <RoomTimer endsAt={view.timerEndsAt} clock={clock} sound />}
          <Stage view={view} busy={busy} act={act} />
        </>
      )}

      {view.phase === 'over' && (
        <>
          {view.result && <VoteResult view={view} />}
          <Ending view={view} />
        </>
      )}

      {view.phase !== 'lobby' && (
        <Players
          view={view}
          action={(p) =>
            canRemove && p.alive ? (
              <button
                className="icon-btn"
                disabled={busy}
                title={th.remove(p.name)}
                aria-label={th.remove(p.name)}
                onClick={() => window.confirm(th.confirmRemove(p.name)) && act('remove', { target: p.id })}
              >
                <Icon name="x" />
              </button>
            ) : null
          }
        />
      )}

      {view.phase === 'over' && (
        <div className="controls">
          <Link className="btn btn-ghost" to="/"><Icon name="home" /> {th.menu}</Link>
          <span className="spacer" />
          <button className="btn btn-primary btn-lg" disabled={busy} onClick={again}><Icon name="repeat" /> {th.again}</button>
        </div>
      )}
    </div>
  )
}

function Lobby({ view, busy, act }: StageProps) {
  const ts = useT().stowaway
  const th = ts.host
  const [wanted, setWanted] = useState(1)
  const count = view.players.length
  const max = maxStowaways(Math.max(count, MIN_PLAYERS))
  const stowaways = Math.min(wanted, max)

  return (
    <>
      <section className="card room-code-card">
        <p>{th.joinAt} <strong>{window.location.host}</strong> → {ts.name}</p>
        <div className="room-code">{view.code}</div>
      </section>

      <section className="card">
        <h2><Icon name="users" /> {th.joined(count, view.config.max)}</h2>
        {count === 0 && <p className="muted">{th.waiting}</p>}
        <Players
          view={view}
          action={(p) => (
            <button className="icon-btn" disabled={busy} aria-label={th.kick(p.name)} onClick={() => act('kick', { target: p.id })}>
              <Icon name="x" />
            </button>
          )}
        />
      </section>

      <section className="card role-editor">
        <h2>🕵️ {th.count}</h2>
        <p className="muted small">{th.countDesc(max)}</p>
        <div className="role-row">
          <button className="btn btn-sm" disabled={stowaways <= 1} onClick={() => setWanted(stowaways - 1)} aria-label={th.less}>−</button>
          <b>{stowaways}</b>
          <button className="btn btn-sm" disabled={stowaways >= max} onClick={() => setWanted(stowaways + 1)} aria-label={th.more}>+</button>
        </div>
      </section>

      <div className="notice">
        <span className="notice-icon"><Icon name="lock" /></span>
        <div>{th.safe}</div>
      </div>
      <div className="step-actions">
        {count < MIN_PLAYERS && <span className="muted">{th.needMore(MIN_PLAYERS - count)}</span>}
        <button className="btn btn-primary btn-lg" disabled={busy || count < MIN_PLAYERS} onClick={() => act('deal', { stowaways })}>
          {th.deal} <Icon name="play" />
        </button>
      </div>
    </>
  )
}

/** Tahap yang sedang berjalan, dengan satu tombol utama untuk lanjut. */
function Stage({ view, busy, act }: StageProps) {
  const th = useT().stowaway.host
  const nameOf = (id: string | null) => view.players.find((p) => p.id === id)?.name ?? ''
  const button = (action: string, label: string, primary = true) => (
    <button className={`btn ${primary ? 'btn-primary btn-lg' : 'btn-secondary'}`} disabled={busy} onClick={() => act(action)}>
      {label}
    </button>
  )

  if (view.time === 'clue') {
    return (
      <section className="card stow-stage">
        <p className="muted">{th.turnOf}</p>
        <h1 className="stow-speaker">{nameOf(view.speaker)}</h1>
        <p>{th.clueRule}</p>
        <div className="stow-actions">
          {!view.lastSpeaker && button('next', th.next)}
          {button('talk', th.talk, view.lastSpeaker)}
        </div>
      </section>
    )
  }

  if (view.time === 'talk') {
    const witnesses = view.players.filter((p) => !p.alive && !p.gone).map((p) => p.name)
    return (
      <section className="card stow-stage">
        <h1>{th.talkGuide}</h1>
        {witnesses.length > 0 && <p>👀 {th.witness(witnesses.join(', '))}</p>}
        <div className="stow-actions">
          {button('minute', th.minute, false)}
          {button('vote', th.vote)}
        </div>
      </section>
    )
  }

  if (view.time === 'vote') {
    const alive = view.players.filter((p) => p.alive)
    const missing = alive.filter((p) => !p.voted).length
    return (
      <section className="card stow-stage">
        <h1>{th.voteGuide}</h1>
        <p className="stow-count" role="status">{th.voted(alive.length - missing, alive.length)}</p>
        <div className="stow-actions">
          <button className="btn btn-secondary" disabled={busy} onClick={() => window.confirm(th.confirmClose(missing)) && act('close')}>
            {th.close}
          </button>
        </div>
      </section>
    )
  }

  if (view.time === 'tie') {
    return (
      <section className="card stow-stage">
        <h1>{th.tie((view.candidates ?? []).map(nameOf).join(', '))}</h1>
        <p>{th.tieGuide}</p>
        <div className="stow-actions">{button('revote', th.revote)}</div>
      </section>
    )
  }

  if (view.time === 'reveal') {
    return (
      <>
        <VoteResult view={view} />
        <div className="controls"><span className="spacer" />{button('round', th.nextRound)}</div>
      </>
    )
  }

  return (
    <>
      <VoteResult view={view} />
      <section className="card stow-stage">
        {view.crewWord ? (
          <>
            <div className="stow-words"><WordBox label={th.crewWord} word={view.crewWord} /></div>
            <h2>{th.judge}</h2>
            <div className="stow-actions">
              <button className="btn btn-secondary" disabled={busy} onClick={() => act('judge', { right: true })}>
                <Icon name="check" /> {th.right}
              </button>
              <button className="btn btn-secondary" disabled={busy} onClick={() => act('judge', { right: false })}>
                <Icon name="x" /> {th.wrong}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="lead">{th.guessGuide}</p>
            <div className="stow-actions">{button('open', th.open)}</div>
          </>
        )}
      </section>
    </>
  )
}
