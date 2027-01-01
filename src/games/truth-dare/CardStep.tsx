import { useEffect, useState } from 'react'
import Icon from '../../components/Icon'
import { useFocusMode } from '../../components/useFocusMode'
import { useT } from '../../i18n'
import { ringBell } from '../change-course/bell'
import { BiText } from '../change-course/SceneView'
import type { CardNote } from './TruthDare'
import type { SpeakCard } from './types'

const EXTRA_SECONDS = 30

function fmt(sec: number) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`
}

/** Satu kartu: tantangan, timer bicara, pembuka kalimat, dan kata bantu. */
export default function CardStep(props: {
  seconds: number
  turn: number
  card: SpeakCard
  note: CardNote
  showTranslation: boolean
  onToggleTranslation: () => void
  onSkip: () => void
  onNext: () => void
}) {
  const { card, showTranslation: show } = props
  useFocusMode()
  const t = useT()
  const tc = t.truthDare.card
  const [left, setLeft] = useState(props.seconds)
  const [total, setTotal] = useState(props.seconds)
  const [running, setRunning] = useState(false)
  const done = left <= 0

  useEffect(() => {
    if (!running || left <= 0) return
    const id = setTimeout(() => setLeft((l) => Math.max(0, l - 1)), 1000)
    return () => clearTimeout(id)
  }, [running, left])

  // Bel berbunyi tiap kali waktu habis, termasuk setelah waktunya ditambah.
  useEffect(() => {
    if (done) ringBell()
  }, [done])

  const addTime = () => {
    setTotal(Math.max(total, left + EXTRA_SECONDS))
    setLeft(left + EXTRA_SECONDS)
    // Menambah waktu setelah bel berarti lanjut bicara; sebelum mulai tidak menjalankan timer.
    if (done) setRunning(true)
  }

  return (
    <div className={`play dock td-card ${card.kind}`}>
      <div className="play-top">
        <span className="play-progress">{t.truthDare.pick.progress(props.turn)}</span>
        <div className={`dock-timer ${done ? 'done' : running ? 'running' : ''}`}>
          <div className="dock-timer-bar" style={{ width: `${(left / total) * 100}%` }} />
          <Icon name="timer" /> <span>{done ? tc.timeUp : fmt(left)}</span>
        </div>
      </div>

      {props.note && (
        <div className="notice compact"><span className="notice-icon"><Icon name="info" /></span><span>{tc[props.note]}</span></div>
      )}

      {done && <div className="dock-banner" role="status"><Icon name="bell" /> {tc.timeUp} {tc.applause}</div>}

      <section className="card dock-question">
        <span className="dock-kind"><Icon name={card.kind === 'truth' ? 'mic' : 'bolt'} /> {card.kind === 'truth' ? 'Truth' : 'Dare'}</span>
        <h1><BiText value={card.text} show={show} /></h1>
        {!done && (
          <button className="btn btn-primary btn-lg" onClick={() => setRunning((r) => !r)}>
            <Icon name={running ? 'pause' : 'play'} /> {running ? tc.pause : left === total ? tc.begin : tc.resume}
          </button>
        )}
      </section>

      {(card.starters.length > 0 || card.words.length > 0) && (
        <p className="dock-help-intro"><strong>{t.dermaga.round.helpTitle}</strong> {t.dermaga.round.helpDesc}</p>
      )}

      <div className="dock-help">
        {card.starters.length > 0 && (
          <section className="card">
            <h2><Icon name="bulb" /> {tc.starters}</h2>
            <ul className="starters">
              {card.starters.map((s) => <li key={s.text}><BiText value={s} show={show} /></li>)}
            </ul>
          </section>
        )}
        {card.words.length > 0 && (
          <section className="card dock-words">
            <h2><Icon name="book" /> {tc.words}</h2>
            <ul>
              {card.words.map((w) => <li key={w.text}><b>{w.text}</b> <span>{w.translation}</span></li>)}
            </ul>
          </section>
        )}
      </div>

      <div className="controls">
        <button className="btn btn-ghost" onClick={addTime}><Icon name="plus" /> {tc.addTime}</button>
        <button className="btn btn-ghost" onClick={props.onToggleTranslation}>
          <Icon name={show ? 'eyeOff' : 'eye'} /> {show ? t.island.context.hideTranslation : t.island.context.showTranslation}
        </button>
        <button className="btn btn-ghost" onClick={props.onSkip}><Icon name="refresh" /> {tc.skip}</button>
        <span className="spacer" />
        <button className={`btn ${done ? 'btn-primary btn-lg' : 'btn-secondary'}`} onClick={props.onNext}>
          {tc.next} <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  )
}
