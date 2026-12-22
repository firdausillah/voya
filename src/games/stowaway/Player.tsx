import { useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { BiText } from '../change-course/SceneView'
import type { PlayerSession, RoomError } from '../werewolf/api'
import { RoomTimer } from '../werewolf/parts'
import { call, playerSession, useStowRoom } from './api'
import { clueStarters, talkStarters } from './bank'
import { Ending, ErrorNotice, Players, VoteResult, WordBox } from './parts'
import type { Bi, PlayerView } from './types'

/** Layar di HP pemain. */
export default function Player() {
  const [session] = useState(playerSession.get)
  if (!session) return <Navigate to="/game/penumpang-gelap" replace />
  return <Phone session={session} />
}

function Phone({ session }: { session: PlayerSession }) {
  const ts = useT().stowaway
  const tp = ts.player
  const navigate = useNavigate()
  const [auth] = useState({ ...session, role: 'player' })
  const { view, error, clock, accept } = useStowRoom<PlayerView>(auth, 3000)
  useFocusMode(view !== null && view.phase === 'play')

  const leave = () => {
    void call({ ...auth, action: 'leave' }).catch(() => undefined)
    playerSession.set(null)
    navigate('/game/penumpang-gelap')
  }

  if (!view || error === 'roomNotFound' || error === 'removed') {
    return (
      <div className="page center-page">
        {error ? <ErrorNotice code={error} /> : <div className="spinner" />}
        {error && <button className="btn" onClick={leave}>{ts.back}</button>}
      </div>
    )
  }

  const me = view.players.find((p) => p.id === view.me.id)
  return (
    <div className="wolf-phone">
      <ErrorNotice code={error} />

      {view.phase === 'lobby' && (
        <section className="card center">
          <h1>{tp.hello(me?.name ?? '')}</h1>
          <p className="lead">{tp.wait}</p>
          <p className="muted">{tp.inRoom(view.players.length, view.config.max)}</p>
          <Players view={view} />
          <button className="btn btn-ghost btn-sm" onClick={leave}>{tp.leave}</button>
        </section>
      )}

      {view.phase === 'play' && (
        <>
          <div className="phone-status">
            <strong>{ts.round(view.round)} · {ts.times[view.time]}</strong>
            {view.time === 'talk' && <RoomTimer endsAt={view.timerEndsAt} clock={clock} />}
          </div>
          {me?.alive ? (
            <Playing view={view} auth={auth} accept={accept} />
          ) : (
            <>
              {(view.time === 'reveal' || view.time === 'guess') && <VoteResult view={view} />}
              {view.crewWord && <div className="stow-words"><WordBox label={ts.host.crewWord} word={view.crewWord} /></div>}
              <section className="card ghost-card">
                <h1>👀 {tp.witness}</h1>
                <p>{tp.witnessRule}</p>
              </section>
            </>
          )}
          <Players view={view} />
        </>
      )}

      {view.phase === 'over' && (
        <>
          <Ending view={view} />
          <Players view={view} />
          <p className="muted center">{tp.stay}</p>
          <button className="btn btn-ghost btn-sm" onClick={leave}>{tp.leave}</button>
        </>
      )}
    </div>
  )
}

function Playing({ view, auth, accept }: { view: PlayerView; auth: object; accept: (v: PlayerView) => void }) {
  const ts = useT().stowaway
  const tp = ts.player
  const { target, level } = view.config
  const speaker = view.players.find((p) => p.id === view.speaker)
  const myTurn = view.speaker === view.me.id
  const word = <WordCard view={view} />

  if (view.time === 'clue') {
    return (
      <>
        <p className={`phone-guide ${myTurn ? 'stow-turn' : ''}`}>{myTurn ? tp.yourTurn : tp.turnOf(speaker?.name ?? '')}</p>
        {word}
        <Starters title={tp.clueStarters} lines={clueStarters(target, level)} />
      </>
    )
  }
  if (view.time === 'talk') {
    return (
      <>
        <p className="phone-guide">{tp.talk}</p>
        {word}
        <Starters title={tp.talkStarters} lines={talkStarters(target)} />
      </>
    )
  }
  if (view.time === 'vote') return <Ballot key={view.ballot} view={view} auth={auth} accept={accept} />
  if (view.time === 'tie') return <><p className="phone-guide">{tp.tie}</p>{word}</>
  return (
    <>
      <VoteResult view={view} />
      {view.crewWord && <div className="stow-words"><WordBox label={ts.host.crewWord} word={view.crewWord} /></div>}
    </>
  )
}

function Starters({ title, lines }: { title: string; lines: Bi[] }) {
  return (
    <div className="say-lines">
      <small>{title}</small>
      {lines.map((l) => <p key={l.text}><BiText value={l} show /></p>)}
    </div>
  )
}

function Ballot({ view, auth, accept }: { view: PlayerView; auth: object; accept: (v: PlayerView) => void }) {
  const tp = useT().stowaway.player
  const [chosen, setChosen] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const done = view.players.find((p) => p.id === view.me.id)?.voted
  const options = view.players.filter(
    (p) => p.alive && p.id !== view.me.id && (!view.candidates || view.candidates.includes(p.id)),
  )

  const cast = async () => {
    setBusy(true)
    setError('')
    try {
      const res = await call<{ view: PlayerView }>({ ...auth, action: 'cast', target: chosen, ballot: view.ballot })
      accept(res.view)
    } catch (err) {
      setError((err as RoomError).code)
    } finally {
      setBusy(false)
    }
  }

  if (done) return <section className="card center"><h1>✅ {tp.casted}</h1></section>
  return (
    <section className="card stow-stage">
      <h1>{tp.pick}</h1>
      <ErrorNotice code={error} />
      <div className="chips stow-ballot">
        {options.map((p) => (
          <button
            key={p.id}
            className={`chip chip-lg ${chosen === p.id ? 'active' : ''}`}
            aria-pressed={chosen === p.id}
            onClick={() => setChosen(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <button className="btn btn-primary btn-lg" disabled={busy || !chosen} onClick={cast}>
        {tp.cast(options.find((p) => p.id === chosen)?.name ?? '')}
      </button>
      <p className="muted small">{tp.castNote}</p>
    </section>
  )
}

/** Kata hanya terlihat selama tombol ditahan, supaya tidak terintip teman sebelah. */
function WordCard({ view }: { view: PlayerView }) {
  const tp = useT().stowaway.player
  const [open, setOpen] = useState(false)
  const { word, hints } = view.me

  // Lepas di mana pun, pindah aplikasi, atau layar mati: kartu langsung tertutup.
  useEffect(() => {
    if (!open) return
    const hide = () => setOpen(false)
    const events = ['pointerup', 'pointercancel', 'keyup', 'blur']
    events.forEach((e) => window.addEventListener(e, hide))
    document.addEventListener('visibilitychange', hide)
    return () => {
      events.forEach((e) => window.removeEventListener(e, hide))
      document.removeEventListener('visibilitychange', hide)
    }
  }, [open])

  if (!word) return null
  return (
    <>
      <button
        className="secret-button stow-secret"
        onPointerDown={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key !== ' ' && e.key !== 'Enter') return
          e.preventDefault()
          setOpen(true)
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span aria-hidden="true">🎫</span>
        <strong>{tp.hold}</strong>
        <small>{tp.holdDesc}</small>
      </button>
      {open && (
        <div className="secret-card">
          <div className="role-card">
            <WordBox label={tp.yourWord} word={word} />
            {hints.length > 0 && (
              <div className="say-lines">
                <small>{tp.hints}</small>
                {hints.map((h) => <p key={h.text}><BiText value={h} show /></p>)}
              </div>
            )}
            <p className="small">{tp.unsure}</p>
          </div>
        </div>
      )}
    </>
  )
}
