import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { useRoom } from './api'
import { ErrorNotice, PlayerChips, RoleSummary, RoomTimer, StoryText, WinnerBanner } from './parts'
import { roleArt } from './roles'
import type { PublicView } from './types'

const TIME_EMOJI = { cards: '🎴', night: '🌙', dawn: '🌅', day: '☀️', dusk: '🌆' }

/** Layar untuk proyektor: hanya berisi hal yang boleh dilihat semua orang. */
export default function Display() {
  const tw = useT().werewolf
  const [params] = useSearchParams()
  const code = params.get('kode') ?? ''
  const auth = useMemo(() => ({ code }), [code])
  const { view, error, clock } = useRoom<PublicView>(auth, 3000)
  useFocusMode()

  if (!view || error === 'roomNotFound') {
    return (
      <div className="page center-page">{error ? <ErrorNotice code={error} /> : <div className="spinner" />}</div>
    )
  }

  const night = view.phase === 'play' && view.time === 'night'
  return (
    <div className={`wolf-display ${night ? 'wolf-night' : ''}`}>
      <ErrorNotice code={error} />
      {view.phase === 'lobby' && (
        <>
          <h1 className="wolf-title"><img src={roleArt('werewolf')} alt="" /> {tw.name}</h1>
          <p className="lead">{tw.host.joinAt} <strong>{window.location.host}</strong> → {tw.name}</p>
          <div className="room-code">{view.code}</div>
          <p className="lead">{tw.player.inRoom(view.players.length, view.config.max)}</p>
        </>
      )}
      {view.phase === 'play' && (
        <>
          <div className="display-time" aria-hidden="true">{TIME_EMOJI[view.time]}</div>
          <h1>{tw.times[view.time]}{view.round ? ` ${view.round}` : ''}</h1>
          <p className="lead">{tw.screen[view.time]}</p>
          <RoomTimer endsAt={view.timerEndsAt} clock={clock} />
          <RoleSummary roles={view.roles} />
        </>
      )}
      {view.phase === 'over' && view.winner && (
        <>
          <WinnerBanner winner={view.winner} />
          {view.ending && <StoryText story={{ items: view.ending }} show />}
        </>
      )}
      <PlayerChips players={view.players} games={view.games} />
    </div>
  )
}
