import Icon from '../../components/Icon'
import { useT } from '../../i18n'
import type { ImageState } from '../../lib/useImageSearch'
import SceneView, { BiText } from './SceneView'
import type { Bi, Scene } from './types'

export function VocabList({ items }: { items: Bi[] }) {
  return (
    <ul className="vocab-list">
      {items.map((v) => (
        <li key={v.text}><strong>{v.text}</strong> <span>{v.translation}</span></li>
      ))}
    </ul>
  )
}

/** Dibaca bersama sebelum bermain: situasi, kalimat pembuka, dan kosakata. */
export default function SceneStep(props: {
  scene: Scene
  image?: ImageState
  showTranslation: boolean
  onToggleTranslation: () => void
  onNextImage: () => void
  onAnother: () => void
  onBack: () => void
  onPlay: () => void
}) {
  const { scene, showTranslation: show } = props
  const t = useT()
  const tc = t.changeCourse.scene

  return (
    <div className="step step-wide">
      <div className="step-head">
        <span className="step-pill"><Icon name="scroll" /> {tc.pill}</span>
        <h1><BiText value={scene.title} show={show} /></h1>
        <p className="lead">{tc.lead}</p>
      </div>

      <SceneView scene={scene} image={props.image} onNextImage={props.onNextImage} showTranslation={show} />

      <section className="scene-opening">
        <small>{tc.opening}</small>
        <p>“{scene.opening.text}”</p>
        {show && <small className="bi-translation">{scene.opening.translation}</small>}
      </section>

      <section className="card">
        <h2><Icon name="book" /> {tc.vocab}</h2>
        <VocabList items={scene.vocab} />
      </section>

      <div className="controls">
        <button className="btn btn-ghost" onClick={props.onBack}><Icon name="arrowLeft" /> {tc.back}</button>
        <button className="btn btn-ghost" onClick={props.onToggleTranslation}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        {(props.image?.candidates.length ?? 0) > 0 && (
          <button className="btn btn-ghost" onClick={props.onNextImage} disabled={props.image?.busy}>
            <Icon name="image" /> {t.island.play.changeImage}
          </button>
        )}
        <span className="spacer" />
        <button className="btn btn-secondary" onClick={props.onAnother}><Icon name="refresh" /> {tc.another}</button>
        <button className="btn btn-primary btn-lg" onClick={props.onPlay}>{tc.play} <Icon name="play" /></button>
      </div>
    </div>
  )
}
