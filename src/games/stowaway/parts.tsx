import type { ReactNode } from 'react'
import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import { BiText } from '../change-course/SceneView'
import type { Bi, PublicView, SeatPlayer } from './types'

/** Potongan tampilan yang dipakai bersama oleh layar moderator dan pemain. */

export function ErrorNotice({ code }: { code: string }) {
  const t = useT()
  if (!code) return null
  const common = t.werewolf.errors
  return (
    <div className="notice error" role="alert">
      <span className="notice-icon"><Icon name="warning" /></span>
      <div><strong>{t.stowaway.errors[code] ?? common[code] ?? common.server}</strong></div>
    </div>
  )
}

export function Players({ view, action }: { view: PublicView; action?: (p: SeatPlayer) => ReactNode }) {
  const tr = useT().stowaway.roles
  return (
    <ul className="player-chips">
      {view.players.map((p) => (
        <li key={p.id} className={p.alive ? 'in' : 'out'}>
          <span>{p.voted ? '✅' : p.alive ? '🙂' : p.gone ? '🚪' : '👀'} {p.name}</span>
          {p.stowaway !== null && <small>{p.stowaway ? `🕵️ ${tr.stowaway}` : `⚓ ${tr.crew}`}</small>}
          {action?.(p)}
        </li>
      ))}
    </ul>
  )
}

/** Hasil voting terakhir: siapa yang keluar, perannya, dan jumlah suara. */
export function VoteResult({ view }: { view: PublicView }) {
  const tr = useT().stowaway.result
  const { result } = view
  if (!result) return null
  const out = view.players.find((p) => p.id === result.id)
  const votes = view.players
    .filter((p) => result.tally[p.id])
    .sort((a, b) => result.tally[b.id] - result.tally[a.id])
  return (
    <section className="card stow-stage">
      <h1>{out ? tr.out(out.name) : tr.none}</h1>
      {out && (
        <p className={`stow-role ${out.stowaway ? 'is-stowaway' : ''}`}>
          {out.stowaway ? `🕵️ ${tr.wasStowaway}` : `⚓ ${tr.wasCrew}`}
        </p>
      )}
      {votes.length > 0 && (
        <p className="muted">{votes.map((p) => `${p.name}: ${tr.votes(result.tally[p.id])}`).join(' · ')}</p>
      )}
    </section>
  )
}

export function WordBox({ label, word, tone }: { label: string; word: Bi; tone?: 'stowaway' }) {
  return (
    <div className={`stow-word ${tone ?? ''}`}>
      <small>{label}</small>
      <strong><BiText value={word} show /></strong>
    </div>
  )
}

export function Ending({ view }: { view: PublicView }) {
  const ts = useT().stowaway
  if (!view.winner) return null
  return (
    <section className="card stow-stage">
      <div className="stow-emoji" aria-hidden="true">{{ crew: '⚓', stowaways: '🕵️', stopped: '🏁' }[view.winner]}</div>
      <h1>{ts.wins[view.winner]}</h1>
      <div className="stow-words">
        {view.crewWord && <WordBox label={ts.host.crewWord} word={view.crewWord} />}
        {view.stowawayWord && <WordBox label={ts.host.stowawayWord} word={view.stowawayWord} tone="stowaway" />}
      </div>
    </section>
  )
}
