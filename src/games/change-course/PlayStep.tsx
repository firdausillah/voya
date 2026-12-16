import { useCallback, useEffect, useRef, useState } from 'react'
import Icon from '../../components/Icon'
import Modal from '../../components/Modal'
import Timer from '../../components/Timer'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import type { ImageState } from '../../lib/useImageSearch'
import { supportLang } from '../island-hopping/types'
import { nextCall, ringBell } from './bell'
import type { BellCall } from './bell'
import { VocabList } from './SceneStep'
import SceneView, { BiText } from './SceneView'
import type { CourseConfig, Scene } from './types'

/** Berapa lama perintah bel tampil sebelum layar kembali tenang. */
const CALL_MS = 3500
const IDEAS_SHOWN = 3

export default function PlayStep(props: {
  scene: Scene
  config: CourseConfig
  image?: ImageState
  showTranslation: boolean
  onToggleTranslation: () => void
  onNextImage: () => void
  onNewScene: () => void
  onFinish: () => void
}) {
  const { scene, config, showTranslation: show } = props
  useFocusMode()
  const t = useT()
  const tc = t.changeCourse.play
  const [call, setCall] = useState<{ id: number; text: BellCall } | null>(null)
  const [helpOpen, setHelpOpen] = useState(false)
  const [helpPage, setHelpPage] = useState(0)
  const lastCall = useRef<BellCall | undefined>(undefined)
  const rings = useRef(0)

  const ring = useCallback(() => {
    ringBell()
    const text = nextCall(config.level, lastCall.current)
    lastCall.current = text
    setCall({ id: ++rings.current, text })
  }, [config.level])

  useEffect(() => {
    if (!call) return
    const id = setTimeout(() => setCall(null), CALL_MS)
    return () => clearTimeout(id)
  }, [call])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === ' ' && !helpOpen) {
        // Spasi selalu berarti bel, juga saat tombol lain sedang terfokus.
        e.preventDefault()
        if (!e.repeat) ring()
      } else if (e.key.toLowerCase() === 'h' && !e.repeat) {
        setHelpOpen((o) => !o)
      }
    }
    // Sebagian browser baru menekan tombol yang terfokus saat spasi dilepas.
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ' && !helpOpen) e.preventDefault()
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [ring, helpOpen])

  const closeHelp = useCallback(() => setHelpOpen(false), [])

  const seconds = Math.round(config.timerMinutes * 60)
  const pages = Math.max(1, Math.ceil(scene.ideas.length / IDEAS_SHOWN))
  const start = (helpPage % pages) * IDEAS_SHOWN
  const support = supportLang(config.target)

  return (
    <div className="play">
      <div className="play-top scene-top">
        <div className="play-theme"><Icon name="scroll" /> {scene.title.text}</div>
        {config.timerOn && <Timer seconds={seconds} warnAt={Math.min(20, Math.round(seconds / 4))} warnLabel={tc.wrapUp} />}
      </div>

      <SceneView scene={scene} image={props.image} onNextImage={props.onNextImage} showTranslation={show} compact />

      <button className={`bell ${call ? 'bell-ringing' : ''}`} onClick={ring}>
        <span key={call?.id ?? 0} className="bell-icon"><Icon name="bell" /></span>
        <span className="bell-text" aria-live="assertive">
          <strong>{call ? call.text[config.target] : tc.bell}</strong>
          <small>{call ? call.text[support] : tc.bellKey}</small>
        </span>
      </button>

      <div className="controls">
        <button className="btn btn-yellow" onClick={() => setHelpOpen(true)}><Icon name="bulb" /> {tc.help}</button>
        <button className="btn btn-ghost" onClick={props.onToggleTranslation}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        <span className="spacer" />
        <button className="btn btn-ghost" onClick={props.onFinish}><Icon name="flag" /> {tc.finish}</button>
        <button className="btn btn-primary btn-lg" onClick={props.onNewScene}>{tc.newScene} <Icon name="arrowRight" /></button>
      </div>

      {helpOpen && (
        <Modal title={<><Icon name="bulb" /> {tc.helpTitle}</>} onClose={closeHelp}>
          <div className="hint-block">
            <h3>{tc.helpIdeas}</h3>
            <ul className="starters">
              {scene.ideas.slice(start, start + IDEAS_SHOWN).map((idea) => (
                <li key={idea.text}><BiText value={idea} show /></li>
              ))}
            </ul>
          </div>
          <div className="hint-block">
            <h3>{t.changeCourse.scene.vocab}</h3>
            <VocabList items={scene.vocab} />
          </div>
          {pages > 1 && (
            <button className="btn btn-secondary" onClick={() => setHelpPage((p) => p + 1)}>
              <Icon name="refresh" /> {tc.moreIdeas}
            </button>
          )}
        </Modal>
      )}
    </div>
  )
}
