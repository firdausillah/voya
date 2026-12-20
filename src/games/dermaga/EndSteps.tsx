import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import type { TargetLang } from '../island-hopping/types'
import { BiText } from '../change-course/SceneView'
import { retellStarters } from './bank'
import type { Asked } from './Dermaga'

function randomIndex(length: number, not: number) {
  if (length < 2) return 0
  const i = Math.floor(Math.random() * (length - 1))
  return i >= not ? i + 1 : i
}

/** Satu pertanyaan acak yang sudah keluar; moderator menunjuk pemain untuk menceritakan jawaban pasangannya. */
export function RetellStep(props: {
  asked: Asked[]
  target: TargetLang
  showTranslation: boolean
  onToggleTranslation: () => void
  onFinish: () => void
}) {
  const { asked, showTranslation: show } = props
  useFocusMode()
  const t = useT()
  const tr = t.dermaga.retell
  const [index, setIndex] = useState(() => Math.floor(Math.random() * asked.length))
  const item = asked[index]
  if (!item) return null

  return (
    <div className="play dock">
      <div className="step-head">
        <span className="step-pill"><Icon name="repeat" /> {tr.title}</span>
        <p className="lead">{tr.lead}</p>
      </div>

      <section className="card dock-question">
        <span className="dock-kind">{tr.roundOf(item.round)}</span>
        <h1><BiText value={item.question.text} show={show} /></h1>
      </section>

      <section className="card">
        <h2><Icon name="bulb" /> {tr.starters}</h2>
        <ul className="starters">
          {retellStarters(props.target).map((s) => <li key={s.text}><BiText value={s} show={show} /></li>)}
        </ul>
      </section>

      <div className="controls">
        <button className="btn btn-ghost" onClick={props.onToggleTranslation}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        <span className="spacer" />
        {asked.length > 1 && (
          <button className="btn btn-secondary" onClick={() => setIndex(randomIndex(asked.length, index))}>
            <Icon name="dice" /> {tr.another}
          </button>
        )}
        <button className="btn btn-primary btn-lg" onClick={props.onFinish}>{tr.finish} <Icon name="flag" /></button>
      </div>
    </div>
  )
}

export function DoneStep({ onAgain }: { onAgain: () => void }) {
  const td = useT().dermaga.done
  return (
    <div className="step recap">
      <div className="step-head">
        <img className="page-art" src="/brand/mascot-celebrate.webp" width={851} height={1032} alt="" />
        <h1>{td.title}</h1>
        <p className="lead">{td.lead}</p>
      </div>
      <div className="step-actions">
        <Link className="btn btn-ghost" to="/"><Icon name="home" /> {td.menu}</Link>
        <button className="btn btn-primary btn-lg" onClick={onAgain}><Icon name="refresh" /> {td.again}</button>
      </div>
    </div>
  )
}
