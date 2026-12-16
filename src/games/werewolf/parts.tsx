import { useEffect, useRef, useState } from 'react'
import { beep } from '../../components/Timer'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import { BiText } from '../change-course/SceneView'
import { ROLE, ROLES } from './roles'
import type { HostPlayer, PublicPlayer, RoleCounts, RoleId, Story, Winner } from './types'

/** Potongan tampilan yang dipakai bersama oleh layar host, pemain, kelas, dan panduan. */

const WINNER_EMOJI: Record<Winner, string> = { village: '🧑‍🌾', wolves: '🐺', jester: '🤡' }

export function RoleName({ id }: { id: RoleId }) {
  const t = useT()
  return <>{ROLE[id].emoji} {t.werewolf.roles[id].name}</>
}

/** Daftar role; aman dibuka siapa saja karena tidak menyebut role pemain. */
export function RoleList({ only }: { only?: RoleCounts }) {
  const tw = useT().werewolf
  return (
    <ul className="role-list">
      {ROLES.filter((r) => !only || only[r.id]).map((r) => (
        <li key={r.id}>
          <span className="role-emoji" aria-hidden="true">{r.emoji}</span>
          <div>
            <strong>{tw.roles[r.id].name}</strong> {only && <span className="badge">×{only[r.id]}</span>}{' '}
            <span className={`team team-${r.team}`}>{tw.teams[r.team]}</span>
            <p>{tw.roles[r.id].task}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function RoleSummary({ roles }: { roles: RoleCounts }) {
  return (
    <div className="role-summary">
      {ROLES.filter((r) => roles[r.id]).map((r) => (
        <span key={r.id}><RoleName id={r.id} /> ×{roles[r.id]}</span>
      ))}
    </div>
  )
}

export function StoryText({ story, show }: { story: Pick<Story, 'items'>; show: boolean }) {
  return (
    <div className="wolf-story-text">
      {story.items.map((item) => (
        <p key={item.text} className={item.fact && `story-fact story-${item.fact}`}>
          {item.fact && <span aria-hidden="true">{item.fact === 'ghost' ? '👻' : '🎉'} </span>}
          <BiText value={item} show={show} />
        </p>
      ))}
    </div>
  )
}

/** Hitung mundur yang sama di semua perangkat, berdasarkan jam server. */
export function RoomTimer({ endsAt, clock, sound = false }: { endsAt: number; clock: number; sound?: boolean }) {
  const t = useT()
  const [now, setNow] = useState(() => Date.now())
  const wasRunning = useRef(false)
  useEffect(() => {
    if (!endsAt) return
    setNow(Date.now())
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [endsAt])
  const left = endsAt ? Math.max(0, Math.ceil((endsAt - now - clock) / 1000)) : 0

  useEffect(() => {
    if (left > 0) wasRunning.current = true
    else if (wasRunning.current) {
      wasRunning.current = false
      if (sound && endsAt) beep()
    }
  }, [left, sound, endsAt])

  if (!endsAt) return null
  return (
    <div className={`room-timer ${left === 0 ? 'timer-done' : left <= 30 ? 'room-timer-warn' : ''}`} role="timer">
      <Icon name="timer" /> {left === 0 ? t.timer.done : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`}
    </div>
  )
}

export function PlayerChips({ players }: { players: PublicPlayer[] }) {
  return (
    <ul className="player-chips">
      {players.map((p) => (
        <li key={p.name} className={p.alive ? 'in' : 'out'}>
          <span>{p.alive ? '🙂' : '👻'} {p.name}</span>
          {p.role && <small><RoleName id={p.role} /></small>}
        </li>
      ))}
    </ul>
  )
}

export function WinnerBanner({ winner }: { winner: Winner }) {
  const tw = useT().werewolf
  return (
    <div className="winner-banner">
      <span className="winner-emoji" aria-hidden="true">{WINNER_EMOJI[winner]}</span>
      <h1>{tw.wins[winner]}</h1>
    </div>
  )
}

export function ErrorNotice({ code }: { code: string }) {
  const tw = useT().werewolf
  if (!code) return null
  return (
    <div className="notice error" role="alert">
      <span className="notice-icon"><Icon name="warning" /></span>
      <div><strong>{tw.errors[code] ?? tw.errors.server}</strong></div>
    </div>
  )
}

/** Isi kartu rahasia, dipakai di HP pemain dan di layar host untuk pemain tanpa HP. */
export function RoleCard({ role, mates }: { role: RoleId; mates: string[] }) {
  const tw = useT().werewolf
  return (
    <>
      <span className="role-card-emoji" aria-hidden="true">{ROLE[role].emoji}</span>
      <h2>{tw.roles[role].name}</h2>
      <p>{tw.roles[role].task}</p>
      <p className="small"><strong>{tw.goals[ROLE[role].team]}</strong></p>
      {role === 'werewolf' && (
        <p className="tip">{tw.player.mates}: <strong>{mates.join(', ') || tw.player.alone}</strong></p>
      )}
    </>
  )
}

/** Pilih pemain yang masih hidup, lalu satu tombol untuk memastikan. */
export function Picker(props: {
  players: HostPlayer[]
  max: number
  busy: boolean
  label: (chosen: number) => string
  onDone: (ids: string[]) => void
}) {
  const [chosen, setChosen] = useState<string[]>([])
  const toggle = (id: string) =>
    setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id].slice(-props.max)))
  return (
    <div className="picker">
      <div className="chips">
        {props.players.filter((p) => p.alive).map((p) => (
          <button
            key={p.id}
            className={`chip chip-lg ${chosen.includes(p.id) ? 'active' : ''}`}
            aria-pressed={chosen.includes(p.id)}
            onClick={() => toggle(p.id)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <button className="btn btn-primary btn-lg" disabled={props.busy} onClick={() => props.onDone(chosen)}>
        {props.label(chosen.length)}
      </button>
    </div>
  )
}
