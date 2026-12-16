import { useCallback, useState } from 'react'
import Icon from '../../components/Icon'
import Modal from '../../components/Modal'
import { useT } from '../../i18n'
import { loadConfig } from './config'
import type { Act } from './HostLobby'
import NightPanel from './NightPanel'
import { Picker, RoleCard, RoleList, RoleName, RoomTimer, StoryText } from './parts'
import type { HostPlayer, HostView } from './types'

/** Asisten host selama permainan: satu langkah pada satu waktu. */
export default function HostPlay({ view, clock, busy, act }: { view: HostView; clock: number; busy: boolean; act: Act }) {
  const tw = useT().werewolf
  const th = tw.host
  const [config] = useState(loadConfig)
  /** Role disembunyikan dulu, kalau-kalau layar ini sedang tampil di proyektor. */
  const [showRoles, setShowRoles] = useState(false)
  const [card, setCard] = useState<HostPlayer | null>(null)
  const [help, setHelp] = useState(false)
  const closeCard = useCallback(() => setCard(null), [])
  const closeHelp = useCallback(() => setHelp(false), [])
  const seconds = config.timerOn ? Math.round(config.timerMinutes * 60) : 0
  const hunter = view.players.find((p) => p.id === view.pendingHunter)
  /** Pemenang diumumkan siang hari, setelah semua bangun dan ceritanya dibacakan. */
  const dawnWin = view.time === 'dawn' && !!view.suggestion
  const winner = view.time === 'night' || view.time === 'dawn' ? null : view.suggestion
  const addMinute = () => {
    const left = Math.max(0, Math.round((view.timerEndsAt - Date.now() - clock) / 1000))
    void act('timer', { seconds: left + 60 })
  }

  return (
    <>
      {view.story && (
        <section className="card wolf-story">
          <h2><Icon name="scroll" /> {th.stories[view.story.kind]}</h2>
          <p className="muted small">{view.reader ? th.ghostReads(view.reader) : th.hostReads}</p>
          <StoryText story={view.story} show />
        </section>
      )}

      {hunter && (
        <section className="card wolf-alert">
          <h2>🏹 {th.hunter(hunter.name)}</h2>
          <p>{th.hunterDesc}</p>
          <Picker
            players={view.players}
            max={1}
            busy={busy}
            label={(n) => (n ? th.hunterTakes : th.hunterNone)}
            onDone={(ids) => act('shot', { id: ids[0] ?? null })}
          />
        </section>
      )}

      {winner && (
        <section className="card wolf-alert">
          <h2>🏁 {tw.wins[winner]}</h2>
          <p>{th.winReason[winner]}</p>
          <button className="btn btn-primary btn-lg" disabled={busy} onClick={() => act('finish', { winner: winner })}>
            {th.announce}
          </button>
        </section>
      )}

      {view.time === 'cards' && (
        <section className="card">
          <h2><Icon name="eye" /> {th.cardsTitle}</h2>
          <p>{th.cardsDesc}</p>
          <button className="btn btn-primary btn-lg" disabled={busy} onClick={() => act('night')}>{th.startNight(1)} 🌙</button>
        </section>
      )}

      {view.time === 'night' && <NightPanel key={view.round} view={view} busy={busy} act={act} showRoles={showRoles} />}

      {view.time === 'dawn' && (
        <section className="card">
          <h2>🌅 {th.dawnTitle}</h2>
          <p>{dawnWin ? th.dawnWin : th.dawnDesc}</p>
          <button className="btn btn-primary btn-lg" disabled={busy} onClick={() => act('day', { seconds: dawnWin ? 0 : seconds })}>{dawnWin ? th.goDay : th.startDay} ☀️</button>
        </section>
      )}

      {view.time === 'day' && !winner && (
        <section className="card">
          <div className="card-head">
            <h2>☀️ {th.dayTitle}</h2>
            <RoomTimer endsAt={view.timerEndsAt} clock={clock} sound />
          </div>
          <div className="wolf-tools">
            <button className="btn btn-sm" disabled={busy} onClick={addMinute}><Icon name="plus" /> {th.addMinute}</button>
            {view.timerEndsAt > 0 && (
              <button className="btn btn-sm" disabled={busy} onClick={() => act('timer', { seconds: 0 })}>{th.stopTimer}</button>
            )}
          </div>
          {!hunter && (
            <>
              <h3>{th.voteTitle}</h3>
              <Picker
                players={view.players}
                max={1}
                busy={busy}
                label={(n) => (n ? th.voteOut : th.voteNone)}
                onDone={(ids) => act('vote', { id: ids[0] ?? null })}
              />
            </>
          )}
        </section>
      )}

      {view.time === 'dusk' && !hunter && !winner && (
        <section className="card">
          <h2>🌆 {th.duskTitle}</h2>
          <button className="btn btn-primary btn-lg" disabled={busy} onClick={() => act('night')}>
            {th.startNight(view.round + 1)} 🌙
          </button>
        </section>
      )}

      <section className="card">
        <div className="card-head">
          <h2><Icon name="users" /> {th.alive(view.players.filter((p) => p.alive).length, view.players.length)}</h2>
          <button className="btn btn-sm" onClick={() => setShowRoles((s) => !s)}>
            <Icon name={showRoles ? 'eyeOff' : 'eye'} /> {showRoles ? th.hideRoles : th.showRoles}
          </button>
        </div>
        <ul className="host-players">
          {view.players.map((p) => (
            <li key={p.id} className={p.alive ? 'in' : 'out'}>
              <span>{p.alive ? '🙂' : '👻'} <strong>{p.name}</strong></span>
              {showRoles && p.role && <span className="muted"><RoleName id={p.role} /></span>}
              <span className="spacer" />
              {!p.phone && p.alive && (
                <button className="btn btn-sm" onClick={() => setCard(p)}><Icon name="eye" /> {th.card}</button>
              )}
              <button className={`btn btn-sm ${p.alive ? 'btn-ghostly' : 'btn-alive'}`} disabled={busy} onClick={() => act('mark', { id: p.id })}>
                {p.alive ? `👻 ${th.markOut}` : `🙂 ${th.markIn}`}
              </button>
            </li>
          ))}
        </ul>
        <button className="btn btn-ghost btn-sm" onClick={() => setHelp(true)}><Icon name="info" /> {tw.allRoles}</button>
      </section>

      {card?.role && (
        <Modal title={card.name} onClose={closeCard}>
          <div className="role-card">
            <RoleCard
              role={card.role}
              name={card.name}
              games={view.games}
              mates={view.players.filter((p) => p.role === 'werewolf' && p.id !== card.id).map((p) => p.name)}
            />
          </div>
        </Modal>
      )}
      {help && <Modal title={tw.allRoles} onClose={closeHelp}><RoleList only={view.roles} /></Modal>}
    </>
  )
}
