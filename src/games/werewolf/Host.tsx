import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { hasAiKey } from '../../lib/settings'
import { callServer, hostSession, useRoom } from './api'
import type { HostSession, RoomError } from './api'
import { loadConfig } from './config'
import HostLobby from './HostLobby'
import type { AiState } from './HostLobby'
import HostPlay from './HostPlay'
import { ErrorNotice, PlayerChips, StoryText, WinnerBanner } from './parts'
import { generateContent } from './storyAi'
import type { HostView } from './types'

export default function Host() {
  const [session] = useState(hostSession.get)
  if (!session) return <Navigate to="/game/werewolf" replace />
  return <Room session={session} />
}

/** Ruang yang ceritanya sedang dibuat, supaya AI tidak dipanggil dua kali. */
const writing = new Set<string>()

function Room({ session }: { session: HostSession }) {
  const tw = useT().werewolf
  const th = tw.host
  const navigate = useNavigate()
  const auth = useMemo(() => ({ code: session.code, hostKey: session.hostKey, role: 'host' }), [session])
  const { view, error, clock, accept } = useRoom<HostView>(auth, 3000)
  const [actionError, setActionError] = useState('')
  const [busy, setBusy] = useState(false)
  const [ai, setAi] = useState<AiState>('idle')
  const rev = view?.rev
  useFocusMode(view !== null && view.phase !== 'lobby')

  const act = useCallback(
    async (action: string, data: object = {}) => {
      setBusy(true)
      setActionError('')
      try {
        const res = await callServer<{ view: HostView }>({ ...auth, ...data, action, rev })
        accept(res.view)
      } catch (err) {
        setActionError((err as RoomError).code)
      } finally {
        setBusy(false)
      }
    },
    [auth, rev, accept],
  )

  const writeStories = useCallback(async () => {
    if (writing.has(session.code)) return
    writing.add(session.code)
    setAi('busy')
    try {
      const content = await generateContent(loadConfig(), session.theme)
      const res = await callServer<{ view: HostView }>({ ...auth, action: 'content', content })
      accept(res.view)
      if (hostSession.get()?.code === session.code) hostSession.set({ ...session, wantsAi: false })
      setAi('done')
    } catch {
      setAi('failed')
    } finally {
      writing.delete(session.code)
    }
  }, [auth, session, accept])

  // Cerita dibuat di belakang layar selagi pemain masuk; sebelum jadi, dipakai cerita siap pakai.
  useEffect(() => {
    if (hostSession.get()?.wantsAi) void writeStories()
  }, [writeStories])

  const leave = () => {
    hostSession.set(null)
    navigate('/game/werewolf')
  }
  const close = async () => {
    if (!window.confirm(th.confirmClose)) return
    await callServer({ ...auth, action: 'close' }).catch(() => undefined)
    leave()
  }
  const again = async () => {
    await act('again')
    if (hasAiKey()) void writeStories()
  }

  if (!view || error === 'roomNotFound') {
    return (
      <div className="page center-page">
        {error ? <ErrorNotice code={error} /> : <div className="spinner" />}
        {error && <button className="btn" onClick={leave}>{tw.backToEntry}</button>}
      </div>
    )
  }

  return (
    <div className="play wolf-host">
      <div className="play-top scene-top">
        <div className="play-theme">
          🐺 {session.code}
          {view.phase === 'play' && ` · ${tw.times[view.time]}${view.round ? ` ${view.round}` : ''}`}
        </div>
        <div className="wolf-tools">
          {view.canUndo && (
            <button className="btn btn-ghost btn-sm" disabled={busy} onClick={() => act('undo')}>
              <Icon name="reset" /> {th.undo}
            </button>
          )}
          <a className="btn btn-ghost btn-sm" href={`/game/werewolf/layar?kode=${session.code}`} target="_blank" rel="noreferrer">
            <Icon name="external" /> {th.display}
          </a>
          <button className="btn btn-ghost btn-sm danger" onClick={close}><Icon name="x" /> {th.close}</button>
        </div>
      </div>

      <ErrorNotice code={actionError || error} />

      {view.phase === 'lobby' && <HostLobby view={view} busy={busy} act={act} ai={ai} onRetryAi={writeStories} />}
      {view.phase === 'play' && <HostPlay view={view} clock={clock} busy={busy} act={act} />}
      {view.phase === 'over' && view.winner && (
        <>
          <WinnerBanner winner={view.winner} />
          {view.ending && <section className="card"><StoryText story={{ items: view.ending }} show /></section>}
          <PlayerChips players={view.players} games={view.games} />
          <div className="controls">
            <Link className="btn btn-ghost" to="/"><Icon name="home" /> {th.menu}</Link>
            <span className="spacer" />
            <button className="btn btn-primary btn-lg" disabled={busy} onClick={again}>
              <Icon name="repeat" /> {th.again}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
