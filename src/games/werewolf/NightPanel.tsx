import { useState } from 'react'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import { BiText } from '../change-course/SceneView'
import { NIGHT_CALLS, bi } from './bank'
import { loadConfig } from './config'
import type { Act } from './HostLobby'
import { Picker } from './parts'
import { roleArt } from './roles'
import type { HostView } from './types'

const POTIONS = ['heal', 'poison'] as const

/** Panduan host memanggil role satu per satu, lalu mencatat siapa yang jadi arwah. */
export default function NightPanel(props: { view: HostView; busy: boolean; act: Act; showRoles: boolean }) {
  const { view, busy, act, showRoles } = props
  const tw = useT().werewolf
  const th = tw.host
  const [at, setAt] = useState(0)
  const [mood] = useState(() => loadConfig().mood)

  // Korban yang baru ditandai malam ini masih bangun kalau dipanggil.
  const marked = view.players.filter((p) => !p.alive && p.cause === 'night' && p.diedRound === view.round)
  const steps = NIGHT_CALLS.filter((c) => view.roles[c.role])
    .map((c) => ({ ...c, names: view.players.filter((p) => p.role === c.role && (p.alive || marked.includes(p))).map((p) => p.name) }))
    // Role arwah dibuka ke semua orang: tidak perlu dipanggil lagi. Kalau dirahasiakan, tetap dipanggil dengan tanda untuk host.
    .filter((s) => s.names.length > 0 || !view.config.reveal)
  const step = steps[at]
  const gone = step?.names.length === 0

  if (!step) {
    return (
      <section className="card">
        <h2>🌙 {th.nightEnd}</h2>
        <p>{th.nightEndDesc}</p>
        {marked.length > 0 && <p className="night-gone">👻 {th.marked(marked.map((p) => p.name).join(', '))}</p>}
        <Picker players={view.players} max={3} busy={busy} label={(n) => th.morning(n + marked.length)} onDone={(dead) => act('morning', { dead })} />
        {steps.length > 0 && (
          <button className="btn btn-ghost btn-sm" onClick={() => setAt(steps.length - 1)}>
            <Icon name="arrowLeft" /> {th.prev}
          </button>
        )}
      </section>
    )
  }

  return (
    <section className="card night-step">
      <div className="card-head">
        <h2 className="night-role"><img src={roleArt(step.role)} alt="" /> {tw.roles[step.role].name}</h2>
        <span className="badge">{at + 1}/{steps.length}</span>
      </div>
      <p className="muted small">{th.readAloud}</p>
      <p className="night-say"><BiText value={bi((mood === 'mystery' && step.mystery) || step.say, view.config.target)} show /></p>
      {gone ? (
        <div className="night-gone"><strong>👻 {th.gone(tw.roles[step.role].name)}</strong><p>{th.pretend}</p></div>
      ) : (
        <>
          {showRoles && <p className="tip">{step.names.join(', ')}</p>}
          <p className="small">{th.notes[step.role]}</p>
        </>
      )}
      {step.role === 'witch' && !gone && (
        <div className="chips">
          {POTIONS.map((k) => (
            <button
              key={k}
              className={`chip ${view.potions[k] ? 'active' : ''}`}
              aria-pressed={view.potions[k]}
              disabled={busy}
              onClick={() => act('potion', { potion: k })}
            >
              {view.potions[k] ? '✅' : '⬜'} {th.potions[k]}
            </button>
          ))}
        </div>
      )}
      <div className="controls">
        {at > 0 && <button className="btn btn-ghost" onClick={() => setAt(at - 1)}><Icon name="arrowLeft" /> {th.prev}</button>}
        <span className="spacer" />
        <button className="btn btn-primary btn-lg" onClick={() => setAt(at + 1)}>{th.next} <Icon name="arrowRight" /></button>
      </div>
    </section>
  )
}
