import { useState } from 'react'
import type { FormEvent } from 'react'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import { loadConfig } from './config'
import { RoleName } from './parts'
import { MIN_PLAYERS, SPECIALS, rolesValid, suggestRoles, withVillagers } from './roles'
import type { HostView, RoleCounts } from './types'

export type Act = (action: string, data?: object) => Promise<void>
export type AiState = 'idle' | 'busy' | 'done' | 'failed'

/** Ruang tunggu: kode, daftar pemain, dan susunan role sebelum dibagikan. */
export default function HostLobby(props: { view: HostView; busy: boolean; act: Act; ai: AiState; onRetryAi: () => void }) {
  const { view, busy, act, ai } = props
  const tw = useT().werewolf
  const th = tw.host
  const [set] = useState(() => loadConfig().set)
  const [name, setName] = useState('')
  /** Perubahan host atas susunan awal; tetap berlaku saat pemain bertambah. */
  const [custom, setCustom] = useState<RoleCounts>({})
  const count = view.players.length
  const planned = Math.max(count, MIN_PLAYERS)
  const roles = withVillagers({ ...suggestRoles(planned, set), ...custom }, planned)
  const wolves = roles.werewolf ?? 0

  const add = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    void act('add', { name })
    setName('')
  }

  return (
    <>
      <section className="card room-code-card">
        <p>{th.joinAt} <strong>{window.location.host}</strong> → {tw.name}</p>
        <div className="room-code">{view.code}</div>
        <p className="muted small">{th.displayTip}</p>
      </section>

      <section className="card">
        <h2><Icon name="users" /> {th.joined(count, view.config.max)}</h2>
        {count === 0 && <p className="muted">{th.waiting}</p>}
        <ul className="player-chips">
          {view.players.map((p) => (
            <li key={p.id}>
              <span>{p.phone ? '📱' : '🙂'} {p.name}</span>
              <button className="icon-btn" disabled={busy} onClick={() => act('kick', { id: p.id })} aria-label={th.kick(p.name)}>
                <Icon name="x" />
              </button>
            </li>
          ))}
        </ul>
        <form className="add-player" onSubmit={add}>
          <input
            type="text"
            maxLength={16}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={th.noPhone}
            aria-label={th.noPhone}
          />
          <button className="btn btn-secondary" disabled={busy || !name.trim()}><Icon name="plus" /> {th.add}</button>
        </form>
      </section>

      <section className="card role-editor">
        <h2><Icon name="box" /> {th.roles}</h2>
        <p className="muted small">{th.rolesDesc(planned)}</p>
        <div className="role-row">
          <span><RoleName id="werewolf" /></span>
          <button className="btn btn-sm" disabled={wolves <= 1} onClick={() => setCustom({ ...custom, werewolf: wolves - 1 })} aria-label={th.less}>
            −
          </button>
          <b>{wolves}</b>
          <button
            className="btn btn-sm"
            disabled={(wolves + 1) * 2 >= planned}
            onClick={() => setCustom({ ...custom, werewolf: wolves + 1 })}
            aria-label={th.more}
          >
            +
          </button>
        </div>
        <div className="chips">
          {SPECIALS.map((id) => (
            <button
              key={id}
              className={`chip ${roles[id] ? 'active' : ''}`}
              aria-pressed={!!roles[id]}
              onClick={() => setCustom({ ...custom, [id]: roles[id] ? 0 : 1 })}
            >
              {roles[id] ? '✓ ' : ''}<RoleName id={id} />
            </button>
          ))}
        </div>
        <p><RoleName id="villager" /> ×{roles.villager}</p>
      </section>

      {ai !== 'idle' && (
        <p className="muted center" role="status">
          {th.ai[ai]}{' '}
          {ai === 'failed' && <button className="btn btn-sm" onClick={props.onRetryAi}>{th.retry}</button>}
        </p>
      )}

      <div className="notice">
        <span className="notice-icon"><Icon name="lock" /></span>
        <div>{th.secret}</div>
      </div>
      <div className="step-actions">
        {count < MIN_PLAYERS && <span className="muted">{th.needMore(MIN_PLAYERS - count)}</span>}
        {count >= MIN_PLAYERS && !rolesValid(roles, count) && <span className="error-text">{tw.errors.badRoles}</span>}
        <button className="btn btn-primary btn-lg" disabled={busy || !rolesValid(roles, count)} onClick={() => act('deal', { roles })}>
          {th.deal} <Icon name="play" />
        </button>
      </div>
    </>
  )
}
