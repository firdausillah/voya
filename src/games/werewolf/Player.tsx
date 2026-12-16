import { useCallback, useEffect, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icon'
import Modal from '../../components/Modal'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { BiText } from '../change-course/SceneView'
import { callServer, playerSession, useRoom } from './api'
import type { PlayerSession } from './api'
import { ErrorNotice, PlayerChips, RoleCard, RoleList, RoleName, RoomTimer, StoryText, WinnerBanner } from './parts'
import { roleArt } from './roles'
import type { PlayerView, RoleId, Story } from './types'

const LINES_SHOWN = 3

/** Layar di HP pemain. */
export default function Player() {
  const [session] = useState(playerSession.get)
  if (!session) return <Navigate to="/game/werewolf" replace />
  return <Phone session={session} />
}

function Phone({ session }: { session: PlayerSession }) {
  const tw = useT().werewolf
  const tp = tw.player
  const navigate = useNavigate()
  const [auth] = useState({ ...session, role: 'player' })
  const { view, error, clock } = useRoom<PlayerView>(auth, 4000)
  const [help, setHelp] = useState(false)
  const closeHelp = useCallback(() => setHelp(false), [])
  useFocusMode(view !== null && view.phase === 'play')

  const leave = () => {
    void callServer({ ...auth, action: 'leave' }).catch(() => undefined)
    playerSession.set(null)
    navigate('/game/werewolf')
  }

  if (!view || error === 'roomNotFound' || error === 'removed') {
    return (
      <div className="page center-page">
        {error ? <ErrorNotice code={error} /> : <div className="spinner" />}
        {error && <button className="btn" onClick={leave}>{tw.backToEntry}</button>}
      </div>
    )
  }

  const { me } = view
  const night = view.phase === 'play' && view.time === 'night'

  return (
    <div className={`wolf-phone ${night ? 'wolf-night' : ''}`}>
      <ErrorNotice code={error} />

      {view.phase === 'lobby' && (
        <section className="card center">
          <h1>{tp.hello(me.name)}</h1>
          <p className="lead">{tp.wait}</p>
          <p className="muted">{tp.inRoom(view.players.length, view.config.max)}</p>
          <PlayerChips players={view.players} games={view.games} />
          <button className="btn btn-ghost btn-sm" onClick={leave}>{tp.leave}</button>
        </section>
      )}

      {view.phase === 'play' && me.role && (
        <>
          <div className="phone-status">
            <strong>{tw.times[view.time]}{view.round ? ` ${view.round}` : ''}</strong>
            <RoomTimer endsAt={view.timerEndsAt} clock={clock} />
          </div>
          {me.alive ? (
            <>
              <p className="phone-guide">{tp.guide[view.time]}</p>
              <SecretCard view={view} role={me.role} />
              {view.story && <Subtitles key={`${view.round}-${view.story.kind}`} story={view.story} />}
            </>
          ) : (
            <Ghost view={view} role={me.role} />
          )}
          <PlayerChips players={view.players} games={view.games} />
        </>
      )}

      {view.phase === 'over' && view.winner && (
        <>
          <WinnerBanner winner={view.winner} />
          {view.ending && <section className="card"><StoryText story={{ items: view.ending }} show /></section>}
          <PlayerChips players={view.players} games={view.games} />
          <p className="muted center">{tp.stay}</p>
          <button className="btn btn-ghost btn-sm" onClick={leave}>{tp.leave}</button>
        </>
      )}

      <button className="btn btn-ghost" onClick={() => setHelp(true)}><Icon name="info" /> {tw.allRoles}</button>
      {help && (
        <Modal title={tw.allRoles} onClose={closeHelp}>
          <RoleList only={view.phase === 'lobby' ? undefined : view.roles} />
        </Modal>
      )}
    </div>
  )
}

/** Role hanya terlihat selama tombol ditahan, supaya tidak terintip teman sebelah. */
function SecretCard({ view, role }: { view: PlayerView; role: RoleId }) {
  const tp = useT().werewolf.player
  const [open, setOpen] = useState(false)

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

  const { me } = view
  const art = roleArt(role, me.name, view.games)
  // Muat gambarnya lebih dulu supaya langsung tampil saat tombol ditahan.
  useEffect(() => {
    new Image().src = art
  }, [art])

  // Contoh kalimat berganti tiap ronde.
  const start = (view.round * LINES_SHOWN) % Math.max(1, me.lines.length)
  const lines = [...me.lines.slice(start), ...me.lines.slice(0, start)].slice(0, LINES_SHOWN)

  return (
    <>
      <button
        className="secret-button"
        onPointerDown={() => setOpen(true)}
        onKeyDown={(e) => {
          if (e.key !== ' ' && e.key !== 'Enter') return
          e.preventDefault()
          setOpen(true)
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <span aria-hidden="true">🎴</span>
        <strong>{tp.hold}</strong>
        <small>{tp.holdDesc}</small>
      </button>
      {open && (
        <div className="secret-card">
          <div className="role-card">
            <RoleCard role={role} mates={me.mates} name={me.name} games={view.games} />
            <div className="say-lines">
              <small>{tp.lines}</small>
              {lines.map((l) => <p key={l.text}><BiText value={l} show /></p>)}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

/** Teks cerita untuk yang kurang jelas mendengar. Tertutup dulu supaya tetap latihan mendengarkan. */
function Subtitles({ story }: { story: Story }) {
  const t = useT()
  const tp = t.werewolf.player
  const [open, setOpen] = useState(false)
  const [show, setShow] = useState(false)
  if (!open) {
    return <button className="btn" onClick={() => setOpen(true)}><Icon name="scroll" /> {tp.subtitles}</button>
  }
  return (
    <section className="card subtitles">
      <StoryText story={story} show={show} />
      <div className="wolf-tools">
        <button className="btn btn-sm" onClick={() => setShow((s) => !s)}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)}><Icon name="x" /> {tp.hideSubtitles}</button>
      </div>
    </section>
  )
}

/** Arwah membacakan cerita langsung dari HP-nya. */
function Ghost({ view, role }: { view: PlayerView; role: RoleId }) {
  const t = useT()
  const tp = t.werewolf.player
  const { story } = view
  const [show, setShow] = useState(true)
  return (
    <section className="card ghost-card">
      <h1><span className="bob ghost-float" aria-hidden="true">👻</span> {tp.ghost}</h1>
      {story ? (
        <>
          <p className={view.reading ? 'ghost-turn' : 'muted'}>
            {view.reading ? `📣 ${tp.yourTurn}` : view.reader ? tp.otherReads(view.reader) : tp.hostReads}
          </p>
          <StoryText story={story} show={show} />
          <button className="btn btn-sm" onClick={() => setShow((s) => !s)}>
            <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
          </button>
        </>
      ) : (
        <p>{tp.ghostWait}</p>
      )}
      <p className="muted small">{tp.ghostRule} {tp.wasRole}: <RoleName id={role} /></p>
    </section>
  )
}
